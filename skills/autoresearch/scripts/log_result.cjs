const fs = require('fs');
const path = require('path');

const [,, mode, iteration, metric, before, after, change, status, commitHash] = process.argv;

const logFile = path.join(process.cwd(), 'results.tsv');
const timestamp = new Date().toISOString();

const header = 'Timestamp\tMode\tIteration\tMetric\tBefore\tAfter\tChange\tStatus\tCommit Hash\n';
const entry = `${timestamp}\t${mode}\t${iteration}\t${metric}\t${before}\t${after}\t${change}\t${status}\t${commitHash}\n`;

if (!fs.existsSync(logFile)) {
    fs.writeFileSync(logFile, header);
}

fs.appendFileSync(logFile, entry);
console.log(`✅ Logged iteration ${iteration} to results.tsv`);
