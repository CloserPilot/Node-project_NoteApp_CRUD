import fs from 'fs'

const dataBuffer = fs.readFileSync('1-json.json', {encoding: 'utf-8'});
const data = JSON.parse(dataBuffer);

const newdata = JSON.stringify({
  ...data,
  name: 'mario',
  age: '24'
})

fs.writeFileSync('1-json.json', newdata);
