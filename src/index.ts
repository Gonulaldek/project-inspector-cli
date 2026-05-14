import { inspect } from './commands/inspect';
import { packageInfo } from './commands/packageInfo';
import { todos } from './commands/todos';

function printUsage(): void {
  console.log('project-inspector-cli');
  console.log('');
  console.log('Usage:');
  console.log('  npm run start -- <command> [path]');
  console.log('');
  console.log('Commands:');
  console.log('  inspect [path]    Folder summary: files, folders, TODOs');
  console.log('  package [path]    Show name, version, scripts and dependencies from package.json');
  console.log('  todos   [path]    Scan source files for TODO/FIXME comments');
  console.log('  help              Show this message');
  console.log('');
  console.log('If [path] is omitted, the current directory (.) is used.');
}

function main(): void {
  const args = process.argv.slice(2);
  const command = args[0];
  const target = args[1] ?? '.';

  if (!command || command === 'help' || command === '--help' || command === '-h') {
    printUsage();
    return;
  }

  switch (command) {
    case 'inspect':
      inspect(target);
      break;
    case 'package':
      packageInfo(target);
      break;
    case 'todos':
      todos(target);
      break;
    default:
      console.error(`Unknown command: ${command}`);
      console.error('');
      printUsage();
      process.exit(1);
  }
}

main();
