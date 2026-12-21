/**
 * Pure TypeScript QR Code Model 2 generator (Byte mode, ECC Level M, Versions 1-10).
 * Zero external dependencies — implements ISO/IEC 18004 Reed-Solomon GF(256),
 * function patterns, BCH format/version metadata, and 8-mask penalty selection.
 */

export interface QrCodeMatrix {
    version: number;
    size: number;
    modules: boolean[][];
}

interface VersionSpec {
    version: number;
    totalCodewords: number;
    ecCodewordsPerBlock: number;
    group1Blocks: number;
    group1DataCodewords: number;
    group2Blocks: number;
    group2DataCodewords: number;
    alignmentPositions: number[];
    remainderBits: number;
}

const ECC_M_VERSIONS: VersionSpec[] = [
    {
        version: 1,
        totalCodewords: 26,
        ecCodewordsPerBlock: 10,
        group1Blocks: 1,
        group1DataCodewords: 16,
        group2Blocks: 0,
        group2DataCodewords: 0,
        alignmentPositions: [],
        remainderBits: 0,
    },
    {
        version: 2,
        totalCodewords: 44,
        ecCodewordsPerBlock: 16,
        group1Blocks: 1,
        group1DataCodewords: 28,
        group2Blocks: 0,
        group2DataCodewords: 0,
        alignmentPositions: [6, 18],
        remainderBits: 7,
    },
    {
        version: 3,
        totalCodewords: 70,
        ecCodewordsPerBlock: 26,
        group1Blocks: 1,
        group1DataCodewords: 44,
        group2Blocks: 0,
        group2DataCodewords: 0,
        alignmentPositions: [6, 22],
        remainderBits: 7,
    },
    {
        version: 4,
        totalCodewords: 100,
        ecCodewordsPerBlock: 18,
        group1Blocks: 2,
        group1DataCodewords: 32,
        group2Blocks: 0,
        group2DataCodewords: 0,
        alignmentPositions: [6, 26],
        remainderBits: 7,
    },
    {
        version: 5,
        totalCodewords: 134,
        ecCodewordsPerBlock: 24,
        group1Blocks: 2,
        group1DataCodewords: 43,
        group2Blocks: 0,
        group2DataCodewords: 0,
        alignmentPositions: [6, 30],
        remainderBits: 7,
    },
    {
        version: 6,
        totalCodewords: 172,
        ecCodewordsPerBlock: 16,
        group1Blocks: 4,
        group1DataCodewords: 27,
        group2Blocks: 0,
        group2DataCodewords: 0,
        alignmentPositions: [6, 34],
        remainderBits: 7,
    },
    {
        version: 7,
        totalCodewords: 196,
        ecCodewordsPerBlock: 18,
        group1Blocks: 4,
        group1DataCodewords: 31,
        group2Blocks: 0,
        group2DataCodewords: 0,
        alignmentPositions: [6, 22, 38],
        remainderBits: 0,
    },
    {
        version: 8,
        totalCodewords: 242,
        ecCodewordsPerBlock: 22,
        group1Blocks: 2,
        group1DataCodewords: 38,
        group2Blocks: 2,
        group2DataCodewords: 39,
        alignmentPositions: [6, 24, 42],
        remainderBits: 0,
    },
    {
        version: 9,
        totalCodewords: 292,
        ecCodewordsPerBlock: 22,
        group1Blocks: 3,
        group1DataCodewords: 36,
        group2Blocks: 2,
        group2DataCodewords: 37,
        alignmentPositions: [6, 26, 46],
        remainderBits: 0,
    },
    {
        version: 10,
        totalCodewords: 346,
        ecCodewordsPerBlock: 26,
        group1Blocks: 4,
        group1DataCodewords: 43,
        group2Blocks: 1,
        group2DataCodewords: 44,
        alignmentPositions: [6, 28, 50],
        remainderBits: 0,
    },
];

// GF(256) lookup tables with primitive polynomial 0x11d
const GF_EXP = new Uint8Array(512);
const GF_LOG = new Uint8Array(256);
(() => {
    let val = 1;
    for (let i = 0; i < 255; i++) {
        GF_EXP[i] = val;
        GF_LOG[val] = i;
        val <<= 1;
        if (val & 0x100) {
            val ^= 0x11d;
        }
    }
    for (let i = 255; i < 512; i++) {
        GF_EXP[i] = GF_EXP[i - 255]!;
    }
})();

function gfMultiply(a: number, b: number): number {
    if (a === 0 || b === 0) {
        return 0;
    }
    return GF_EXP[(GF_LOG[a]! + GF_LOG[b]!) % 255]!;
}

function buildReedSolomonDivisor(degree: number): Uint8Array {
    let poly = new Uint8Array([1]);
    for (let i = 0; i < degree; i++) {
        const next = new Uint8Array(poly.length + 1);
        const factor = GF_EXP[i]!;
        for (let j = 0; j < poly.length; j++) {
            next[j]! ^= poly[j]!;
            next[j + 1]! ^= gfMultiply(poly[j]!, factor);
        }
        poly = next;
    }
    return poly;
}

function computeReedSolomonEc(data: Uint8Array, ecCount: number): Uint8Array {
    const divisor = buildReedSolomonDivisor(ecCount);
    const buffer = new Uint8Array(data.length + ecCount);
    buffer.set(data);

    for (let i = 0; i < data.length; i++) {
        const coef = buffer[i]!;
        if (coef !== 0) {
            for (let j = 0; j < divisor.length; j++) {
                buffer[i + j]! ^= gfMultiply(divisor[j]!, coef);
            }
        }
    }

    return buffer.slice(data.length);
}

function encodeUtf8Bytes(text: string): Uint8Array {
    return new TextEncoder().encode(text);
}

function totalDataCapacityBytes(spec: VersionSpec): number {
    return spec.group1Blocks * spec.group1DataCodewords + spec.group2Blocks * spec.group2DataCodewords;
}

function selectVersion(byteLength: number): VersionSpec {
    for (const spec of ECC_M_VERSIONS) {
        const charCountBits = spec.version <= 9 ? 8 : 16;
        const headerBits = 4 + charCountBits;
        const requiredBits = headerBits + byteLength * 8;
        const capacityBits = totalDataCapacityBytes(spec) * 8;
        if (requiredBits <= capacityBits) {
            return spec;
        }
    }

    throw new Error(`Payload exceeds supported QR Code capacity (Versions 1-10 ECC M): ${byteLength} bytes.`);
}

function appendBits(target: number[], value: number, bitCount: number): void {
    for (let i = bitCount - 1; i >= 0; i--) {
        target.push((value >> i) & 1);
    }
}

function encodeDataCodewords(bytes: Uint8Array, spec: VersionSpec): Uint8Array {
    const totalDataBytes = totalDataCapacityBytes(spec);
    const capacityBits = totalDataBytes * 8;
    const bits: number[] = [];

    // Byte mode indicator (0100) + character count
    appendBits(bits, 0b0100, 4);
    appendBits(bits, bytes.length, spec.version <= 9 ? 8 : 16);

    for (const byte of bytes) {
        appendBits(bits, byte, 8);
    }

    // Terminator up to 4 zero bits
    const terminatorLength = Math.min(4, capacityBits - bits.length);
    for (let i = 0; i < terminatorLength; i++) {
        bits.push(0);
    }

    // Pad to byte boundary
    while (bits.length % 8 !== 0) {
        bits.push(0);
    }

    const codewords = new Uint8Array(totalDataBytes);
    let writeIndex = 0;
    for (let i = 0; i < bits.length; i += 8) {
        let byte = 0;
        for (let b = 0; b < 8; b++) {
            byte = (byte << 1) | (bits[i + b] ?? 0);
        }
        codewords[writeIndex++] = byte;
    }

    const padBytes = [0xec, 0x11];
    let padIndex = 0;
    while (writeIndex < totalDataBytes) {
        codewords[writeIndex++] = padBytes[padIndex % 2]!;
        padIndex++;
    }

    return codewords;
}

function buildFinalBitStream(dataCodewords: Uint8Array, spec: VersionSpec): number[] {
    const dataBlocks: Uint8Array[] = [];
    const ecBlocks: Uint8Array[] = [];

    let offset = 0;
    for (let i = 0; i < spec.group1Blocks; i++) {
        const block = dataCodewords.slice(offset, offset + spec.group1DataCodewords);
        offset += spec.group1DataCodewords;
        dataBlocks.push(block);
        ecBlocks.push(computeReedSolomonEc(block, spec.ecCodewordsPerBlock));
    }
    for (let i = 0; i < spec.group2Blocks; i++) {
        const block = dataCodewords.slice(offset, offset + spec.group2DataCodewords);
        offset += spec.group2DataCodewords;
        dataBlocks.push(block);
        ecBlocks.push(computeReedSolomonEc(block, spec.ecCodewordsPerBlock));
    }

    const interleaved: number[] = [];
    const maxDataLen = Math.max(...dataBlocks.map((b) => b.length));
    for (let col = 0; col < maxDataLen; col++) {
        for (const block of dataBlocks) {
            if (col < block.length) {
                interleaved.push(block[col]!);
            }
        }
    }
    for (let col = 0; col < spec.ecCodewordsPerBlock; col++) {
        for (const block of ecBlocks) {
            interleaved.push(block[col]!);
        }
    }

    const bitStream: number[] = [];
    for (const cw of interleaved) {
        appendBits(bitStream, cw, 8);
    }
    for (let i = 0; i < spec.remainderBits; i++) {
        bitStream.push(0);
    }

    return bitStream;
}

export function computeFormatInfoBits(mask: number, eccLevelBits = 0b00): number {
    // ECC Level M = 00; BCH(15, 5) with generator 0x537, masked with 0x5412
    const data = ((eccLevelBits & 0x3) << 3) | (mask & 0x7);
    let rem = data << 10;
    for (let i = 14; i >= 10; i--) {
        if ((rem >> i) & 1) {
            rem ^= 0x537 << (i - 10);
        }
    }
    return (((data << 10) | rem) ^ 0x5412) & 0x7fff;
}

export function computeVersionInfoBits(version: number): number {
    // BCH(18, 6) with generator 0x1f25 (unmasked)
    let rem = version << 12;
    for (let i = 17; i >= 12; i--) {
        if ((rem >> i) & 1) {
            rem ^= 0x1f25 << (i - 12);
        }
    }
    return ((version << 12) | rem) & 0x3ffff;
}

function createEmptyGrid(size: number): { modules: boolean[][]; isFunction: boolean[][] } {
    const modules = Array.from({ length: size }, () => Array<boolean>(size).fill(false));
    const isFunction = Array.from({ length: size }, () => Array<boolean>(size).fill(false));
    return { modules, isFunction };
}

function setFunctionModule(
    modules: boolean[][],
    isFunction: boolean[][],
    row: number,
    col: number,
    dark: boolean,
): void {
    modules[row]![col] = dark;
    isFunction[row]![col] = true;
}

function drawFinderPattern(modules: boolean[][], isFunction: boolean[][], startRow: number, startCol: number, size: number): void {
    for (let dr = -1; dr <= 7; dr++) {
        for (let dc = -1; dc <= 7; dc++) {
            const r = startRow + dr;
            const c = startCol + dc;
            if (r < 0 || r >= size || c < 0 || c >= size) {
                continue;
            }
            const dist = Math.max(Math.abs(dr - 3), Math.abs(dc - 3));
            const dark = dist !== 2 && dist !== 4;
            setFunctionModule(modules, isFunction, r, c, dark);
        }
    }
}

function drawAlignmentPattern(modules: boolean[][], isFunction: boolean[][], centerRow: number, centerCol: number): void {
    for (let dr = -2; dr <= 2; dr++) {
        for (let dc = -2; dc <= 2; dc++) {
            const dist = Math.max(Math.abs(dr), Math.abs(dc));
            setFunctionModule(modules, isFunction, centerRow + dr, centerCol + dc, dist !== 1);
        }
    }
}

function drawFunctionPatterns(spec: VersionSpec, size: number): { modules: boolean[][]; isFunction: boolean[][] } {
    const { modules, isFunction } = createEmptyGrid(size);

    // Three 7x7 finder patterns + 1px separators
    drawFinderPattern(modules, isFunction, 0, 0, size);
    drawFinderPattern(modules, isFunction, 0, size - 7, size);
    drawFinderPattern(modules, isFunction, size - 7, 0, size);

    // Timing patterns (row 6 and col 6)
    for (let i = 8; i < size - 8; i++) {
        const dark = i % 2 === 0;
        if (!isFunction[6]![i]) {
            setFunctionModule(modules, isFunction, 6, i, dark);
        }
        if (!isFunction[i]![6]) {
            setFunctionModule(modules, isFunction, i, 6, dark);
        }
    }

    // Alignment patterns
    const pos = spec.alignmentPositions;
    for (const r of pos) {
        for (const c of pos) {
            if (!isFunction[r]![c]) {
                drawAlignmentPattern(modules, isFunction, r, c);
            }
        }
    }

    // Reserve format information cells (top-left, top-right, bottom-left) + dark module
    setFunctionModule(modules, isFunction, size - 8, 8, true);
    for (let i = 0; i < 9; i++) {
        if (i !== 6) {
            isFunction[8]![i] = true;
            isFunction[i]![8] = true;
        }
    }
    for (let i = size - 8; i < size; i++) {
        isFunction[8]![i] = true;
    }
    for (let i = size - 7; i < size; i++) {
        isFunction[i]![8] = true;
    }

    // Version information blocks for Version >= 7
    if (spec.version >= 7) {
        const versionBits = computeVersionInfoBits(spec.version);
        for (let k = 0; k < 18; k++) {
            const dark = ((versionBits >> k) & 1) === 1;
            const a = Math.floor(k / 3);
            const b = size - 11 + (k % 3);
            setFunctionModule(modules, isFunction, a, b, dark);
            setFunctionModule(modules, isFunction, b, a, dark);
        }
    }

    return { modules, isFunction };
}

function drawFormatInfo(modules: boolean[][], size: number, mask: number): void {
    const bits = computeFormatInfoBits(mask);

    // Bit 14 (MSB) -> (8, 0), bit 0 (LSB) -> (0, 8)
    for (let i = 0; i <= 5; i++) {
        modules[8]![i] = ((bits >> (14 - i)) & 1) === 1;
    }
    modules[8]![7] = ((bits >> 8) & 1) === 1;
    modules[8]![8] = ((bits >> 7) & 1) === 1;
    modules[7]![8] = ((bits >> 6) & 1) === 1;
    for (let i = 0; i <= 5; i++) {
        modules[5 - i]![8] = ((bits >> (5 - i)) & 1) === 1;
    }

    // Second copy: bits 14..8 along col 8 bottom-up, bits 7..0 along row 8 left-to-right
    for (let i = 0; i < 7; i++) {
        modules[size - 1 - i]![8] = ((bits >> (14 - i)) & 1) === 1;
    }
    for (let i = 0; i < 8; i++) {
        modules[8]![size - 8 + i] = ((bits >> (7 - i)) & 1) === 1;
    }
}

function shouldInvertMask(mask: number, row: number, col: number): boolean {
    switch (mask) {
        case 0:
            return (row + col) % 2 === 0;
        case 1:
            return row % 2 === 0;
        case 2:
            return col % 3 === 0;
        case 3:
            return (row + col) % 3 === 0;
        case 4:
            return (Math.floor(row / 2) + Math.floor(col / 3)) % 2 === 0;
        case 5:
            return ((row * col) % 2) + ((row * col) % 3) === 0;
        case 6:
            return (((row * col) % 2) + ((row * col) % 3)) % 2 === 0;
        default:
            return (((row + col) % 2) + ((row * col) % 3)) % 2 === 0;
    }
}

function placeAndMaskData(
    baseModules: boolean[][],
    isFunction: boolean[][],
    bitStream: number[],
    size: number,
    mask: number,
): boolean[][] {
    const modules = baseModules.map((row) => [...row]);
    let bitIdx = 0;
    let upward = true;

    for (let rightCol = size - 1; rightCol >= 1; rightCol -= 2) {
        if (rightCol === 6) {
            rightCol = 5;
        }
        for (let step = 0; step < size; step++) {
            const row = upward ? size - 1 - step : step;
            for (let dx = 0; dx < 2; dx++) {
                const col = rightCol - dx;
                if (!isFunction[row]![col]) {
                    const dataBit = bitIdx < bitStream.length ? bitStream[bitIdx++]! === 1 : false;
                    modules[row]![col] = dataBit !== shouldInvertMask(mask, row, col);
                }
            }
        }
        upward = !upward;
    }

    drawFormatInfo(modules, size, mask);
    return modules;
}

function countFinderLikeRunPenalty(line: boolean[]): number {
    let penalty = 0;
    for (let i = 0; i <= line.length - 7; i++) {
        // Check 1:1:3:1:1 pattern (1, 0, 1, 1, 1, 0, 1)
        const matchesCore =
            line[i] === true &&
            line[i + 1] === false &&
            line[i + 2] === true &&
            line[i + 3] === true &&
            line[i + 4] === true &&
            line[i + 5] === false &&
            line[i + 6] === true;

        if (!matchesCore) {
            continue;
        }

        const beforeClear = i >= 4 && !line[i - 1] && !line[i - 2] && !line[i - 3] && !line[i - 4];
        const afterClear =
            i + 10 < line.length && !line[i + 7] && !line[i + 8] && !line[i + 9] && !line[i + 10];
        if (beforeClear || afterClear) {
            penalty += 40;
        }
    }
    return penalty;
}

function evaluatePenaltyScore(modules: boolean[][], size: number): number {
    let penalty = 0;

    // Rule 1: 5+ consecutive same-color modules in rows and columns
    for (let r = 0; r < size; r++) {
        let runColor = modules[r]![0]!;
        let runLength = 1;
        for (let c = 1; c < size; c++) {
            if (modules[r]![c] === runColor) {
                runLength++;
            } else {
                if (runLength >= 5) {
                    penalty += 3 + (runLength - 5);
                }
                runColor = modules[r]![c]!;
                runLength = 1;
            }
        }
        if (runLength >= 5) {
            penalty += 3 + (runLength - 5);
        }
        penalty += countFinderLikeRunPenalty(modules[r]!);
    }

    for (let c = 0; c < size; c++) {
        const colLine = Array.from({ length: size }, (_, r) => modules[r]![c]!);
        let runColor = colLine[0]!;
        let runLength = 1;
        for (let r = 1; r < size; r++) {
            if (colLine[r] === runColor) {
                runLength++;
            } else {
                if (runLength >= 5) {
                    penalty += 3 + (runLength - 5);
                }
                runColor = colLine[r]!;
                runLength = 1;
            }
        }
        if (runLength >= 5) {
            penalty += 3 + (runLength - 5);
        }
        penalty += countFinderLikeRunPenalty(colLine);
    }

    // Rule 2: 2x2 same-color blocks
    for (let r = 0; r < size - 1; r++) {
        for (let c = 0; c < size - 1; c++) {
            const color = modules[r]![c]!;
            if (
                modules[r]![c + 1] === color &&
                modules[r + 1]![c] === color &&
                modules[r + 1]![c + 1] === color
            ) {
                penalty += 3;
            }
        }
    }

    // Rule 4: dark/light balance
    let darkCount = 0;
    for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
            if (modules[r]![c]) {
                darkCount++;
            }
        }
    }
    const percent = (darkCount * 100) / (size * size);
    const k = Math.floor(Math.abs(percent - 50) / 5);
    penalty += k * 10;

    return penalty;
}

export function generateQrCodeMatrix(value: string): QrCodeMatrix {
    if (!value || value.trim() === '') {
        throw new Error('QR code value must be a non-empty string.');
    }

    const bytes = encodeUtf8Bytes(value);
    const spec = selectVersion(bytes.length);
    const size = spec.version * 4 + 17;
    const dataCodewords = encodeDataCodewords(bytes, spec);
    const bitStream = buildFinalBitStream(dataCodewords, spec);
    const { modules: baseModules, isFunction } = drawFunctionPatterns(spec, size);

    let bestModules = placeAndMaskData(baseModules, isFunction, bitStream, size, 0);
    let bestScore = evaluatePenaltyScore(bestModules, size);

    for (let mask = 1; mask < 8; mask++) {
        const candidate = placeAndMaskData(baseModules, isFunction, bitStream, size, mask);
        const score = evaluatePenaltyScore(candidate, size);
        if (score < bestScore) {
            bestScore = score;
            bestModules = candidate;
        }
    }

    return {
        version: spec.version,
        size,
        modules: bestModules,
    };
}
