import yargs from 'yargs';
import { hideBin } from 'yargs/helpers';
import { addNote, listNote, readNote, removeNote } from './notes.js';

yargs(hideBin(process.argv))
  .command({
    command: 'add',
    description: 'Add note',
    builder: {
      title: {
        describe: 'Note title',
        demandOption: true,
        type: 'string'
      },
      body: {
        describe: 'Note body',
        demandOption: true,
        type: 'string'
      }
    },
    handler: argv => addNote(argv)
  })
  .command({
    command: 'remove',
    description: 'Remove note',
    builder: {
      title: {
        describe: 'Note title',
        demandOption: true,
        type: 'string'
      }
    },
    handler: argv => removeNote(argv)
  })
  .command({
    command: 'list',
    description: ' List Your Notes',
    handler: () => {
      listNote()
    }
  })
  .command({
    command: 'read',
    description: ' Read a Note',
    builder: {
      title: {
        describe: 'Note title',
        demandOption: true,
        type: 'string'
      }
    },
    handler: argv => readNote(argv)

  })
  .help()
  .parse();