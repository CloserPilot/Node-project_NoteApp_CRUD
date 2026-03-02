import chalk from 'chalk';
import fs from 'fs';

function loadNotes() {
  try {
    const bufferData = fs.readFileSync('notes.json', { encoding: 'utf-8' });
    return JSON.parse(bufferData)
  } catch (error) {
    console.log("No existe el archivo")
    return []
  }
}

function saveNotes(notes) {
  fs.writeFileSync('notes.json', JSON.stringify(notes));
}



function addNote({ title, body }) {
  const data = loadNotes();

  if (data.some(note => note.title === title)) {
    return console.log('Duplicado')
  }
  data.push({ title, body })
  saveNotes(data);
}



function removeNote({ title }) {
  const data = loadNotes();
  const filteredNotes = data.filter(note => note.title !== title);
  if(data.length === filteredNotes.length){
    return console.log('No se encontro la nota: ', title);
  }
  saveNotes(filteredNotes);
  console.log('Nota eliminada: ', title);
}



function listNote() {
  const notes = loadNotes();
  notes.forEach(element => {
    console.log('-', element.title)
  });
}



function readNote({ title }) {
  const notes = loadNotes();
  const note = notes.find(note => note.title === title);
  if(!note){
    return console.log(chalk.red.inverse('Nota no encontrada'));
  }
  console.log('Nota encontrada:')
  console.log(chalk.inverse(note.title))
  console.log(note.body)

}

export {
  addNote,
  removeNote,
  listNote,
  readNote
}