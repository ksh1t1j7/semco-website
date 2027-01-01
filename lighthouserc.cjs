module.exports={ci:{assert:{assertions:{
  'categories:performance':['warn',{minScore:0.8}],
  'categories:accessibility':['warn',{minScore:0.95}],
  'largest-contentful-paint':['warn',{maxNumericValue:2500}],
  'cumulative-layout-shift':['warn',{maxNumericValue:0.1}]
}}}}
