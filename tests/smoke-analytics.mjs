import { parseLabCsv, serializeToCsv } from '../src/features/analytics-lab/utils/csvParser.ts';
import {
  computeDescriptiveStats,
  computePearsonCorrelation,
  countDuplicateRows,
  detectOutliers,
} from '../src/features/analytics-lab/utils/stats.ts';

const parsed = parseLabCsv('id,cat,val\n1,"A, B",10\n2,C,20\n3,C,\n1,"A, B",10');
console.log('PARSED_ROWS=' + parsed.rows.length);
console.log('QUOTED_CAT=' + parsed.rows[0].cat);
console.log('MISSING_IS_NULL=' + (parsed.rows[2].val === null));
console.log('DUPES=' + countDuplicateRows(parsed.headers, parsed.rows));
console.log('MEAN=' + computeDescriptiveStats(parsed.rows, 'val')?.mean.toFixed(2));
console.log('SERIALIZED_QUOTED=' + serializeToCsv(parsed.headers, parsed.rows).includes('"A, B"'));

let emptyRejected = false;
try {
  parseLabCsv('   ');
} catch {
  emptyRejected = true;
}
console.log('EMPTY_REJECTED=' + emptyRejected);

let headerOnlyRejected = false;
try {
  parseLabCsv('id,val');
} catch {
  headerOnlyRejected = true;
}
console.log('HEADER_ONLY_REJECTED=' + headerOnlyRejected);

const corr = computePearsonCorrelation(parsed.rows, 'id', 'val');
console.log('CORR_STRENGTH=' + corr.strength);
console.log('OUTLIER_RECORDS=' + detectOutliers(parsed.rows, 'val', 1.5).records.length);
