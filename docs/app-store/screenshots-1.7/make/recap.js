// recapture selected shots: node recap.js 06-lesson 03-widget
process.argv.slice(2).forEach(n=>process.env['ONLY_'+n]=1);
