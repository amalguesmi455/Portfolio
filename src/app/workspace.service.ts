import { Injectable, computed, signal } from '@angular/core';

export type WorkspaceLogLevel = 'INFO' | 'DEBUG' | 'SUCCESS' | 'WARN';
export type WorkspaceFileKind = 'ts' | 'json' | 'md' | 'log' | 'http' | 'pdf';
export type SystemStatus = 'ready' | 'compiling' | 'debugging' | 'success' | 'warning';

export interface WorkspaceFile {
  id: string;
  label: string;
  path: string;
  folder: 'src' | 'debug' | 'docs';
  extension: WorkspaceFileKind;
  sectionId: string;
  description: string;
  tags: string[];
}

export interface TerminalLog {
  id: number;
  level: WorkspaceLogLevel;
  message: string;
  context?: string;
}

export interface CommandItem {
  id: string;
  label: string;
  subtitle: string;
  file: WorkspaceFile;
  type: 'file' | 'section' | 'project';
}

const WORKSPACE_FILES: WorkspaceFile[] = [
  {
    id: 'about',
    label: 'about.amal.ts',
    path: 'src/about.amal.ts',
    folder: 'src',
    extension: 'ts',
    sectionId: 'about',
    description: 'Developer profile and systems mindset',
    tags: ['profile', 'full stack', 'systems']
  },
  {
    id: 'skills',
    label: 'systems.json',
    path: 'src/systems.json',
    folder: 'src',
    extension: 'json',
    sectionId: 'skills',
    description: 'Frontend, backend, AI, data, and dev tools systems',
    tags: ['skills', 'systems', 'architecture']
  },
  {
    id: 'projects',
    label: 'projects.md',
    path: 'src/projects.md',
    folder: 'src',
    extension: 'md',
    sectionId: 'projects',
    description: 'Selected shipped and optimized work',
    tags: ['projects', 'case studies', 'shipping']
  },
  {
    id: 'experience',
    label: 'experience.log',
    path: 'src/experience.log',
    folder: 'src',
    extension: 'log',
    sectionId: 'experience',
    description: 'Professional diagnostics and delivery history',
    tags: ['experience', 'logs', 'diagnostics']
  },
  {
    id: 'contact',
    label: 'contact.http',
    path: 'src/contact.http',
    folder: 'src',
    extension: 'http',
    sectionId: 'contact',
    description: 'Contact request endpoint',
    tags: ['contact', 'request', 'api']
  },
  {
    id: 'system',
    label: 'system.log',
    path: 'debug/system.log',
    folder: 'debug',
    extension: 'log',
    sectionId: 'hero',
    description: 'Workspace boot and debug messages',
    tags: ['terminal', 'debug', 'status']
  },
  {
    id: 'resume',
    label: 'resume.pdf',
    path: 'docs/resume.pdf',
    folder: 'docs',
    extension: 'pdf',
    sectionId: 'cv',
    description: 'Classic PDF resume attachment',
    tags: ['resume', 'cv', 'document']
  }
];

@Injectable({ providedIn: 'root' })
export class WorkspaceService {
  readonly files = signal<WorkspaceFile[]>(WORKSPACE_FILES);
  readonly activeFile = signal<WorkspaceFile>(WORKSPACE_FILES[0]);
  readonly openTabs = signal<WorkspaceFile[]>([WORKSPACE_FILES[0], WORKSPACE_FILES[1]]);
  readonly selectedSection = signal<string>(WORKSPACE_FILES[0].sectionId);
  readonly systemStatus = signal<SystemStatus>('ready');
  readonly commandPaletteOpen = signal(false);
  readonly commandQuery = signal('');
  readonly terminalLogs = signal<TerminalLog[]>([
    { id: 1, level: 'INFO', message: 'Workspace initialized: AMAL_PORTFOLIO' },
    { id: 2, level: 'DEBUG', message: 'Resolving systems: frontend, backend, data, AI' },
    { id: 3, level: 'SUCCESS', message: 'Portfolio ready for review' }
  ]);

  readonly filesByFolder = computed(() => {
    const grouped = new Map<WorkspaceFile['folder'], WorkspaceFile[]>();

    this.files().forEach((file) => {
      grouped.set(file.folder, [...(grouped.get(file.folder) ?? []), file]);
    });

    return Array.from(grouped.entries()).map(([folder, files]) => ({ folder, files }));
  });

  readonly commandItems = computed<CommandItem[]>(() => {
    const files = this.files();
    const sectionItems = files.map((file) => ({
      id: `section-${file.id}`,
      label: `Go to ${file.label}`,
      subtitle: file.description,
      file,
      type: 'section' as const
    }));

    const projectItems = ['CineMood', 'Made4You', 'Auth App', 'Smart Parking', 'Task Manager'].map((name) => ({
      id: `project-${name.toLowerCase().replace(/\s+/g, '-')}`,
      label: name,
      subtitle: 'Open projects.md and inspect project module',
      file: files.find((file) => file.id === 'projects') ?? files[0],
      type: 'project' as const
    }));

    return [
      ...files.map((file) => ({
        id: `file-${file.id}`,
        label: file.label,
        subtitle: file.path,
        file,
        type: 'file' as const
      })),
      ...sectionItems,
      ...projectItems
    ];
  });

  readonly filteredCommands = computed(() => {
    const query = this.commandQuery().trim().toLowerCase();

    if (!query) {
      return this.commandItems().slice(0, 8);
    }

    return this.commandItems()
      .filter((item) => {
        const haystack = `${item.label} ${item.subtitle} ${item.file.tags.join(' ')}`.toLowerCase();
        return haystack.includes(query);
      })
      .slice(0, 10);
  });

  openFile(file: WorkspaceFile, source = 'explorer'): void {
    this.systemStatus.set('compiling');
    this.activeFile.set(file);
    this.selectedSection.set(file.sectionId);
    this.openTabs.update((tabs) => (tabs.some((tab) => tab.id === file.id) ? tabs : [...tabs, file]));
    this.log('INFO', `Opening ${file.label}`, source);
    this.log('DEBUG', `Compiling section target: #${file.sectionId}`, file.path);

    window.setTimeout(() => {
      this.systemStatus.set(file.id === 'system' ? 'debugging' : 'success');
      this.log('SUCCESS', `${file.label} loaded`, 'workspace');
    }, 320);
  }

  switchTab(file: WorkspaceFile): void {
    this.activeFile.set(file);
    this.selectedSection.set(file.sectionId);
    this.systemStatus.set('debugging');
    this.log('DEBUG', `Tab switched to ${file.label}`, 'editor-tabs');
  }

  setSection(sectionId: string): void {
    const file = this.files().find((item) => item.sectionId === sectionId);

    if (file && this.activeFile().id !== file.id) {
      this.openFile(file, 'scroll-sync');
      return;
    }

    this.selectedSection.set(sectionId);
  }

  toggleCommandPalette(open = !this.commandPaletteOpen()): void {
    this.commandPaletteOpen.set(open);
    this.commandQuery.set('');
    this.log(open ? 'INFO' : 'DEBUG', open ? 'Command palette opened' : 'Command palette closed', 'ctrl+p');
  }

  runCommand(item: CommandItem): WorkspaceFile {
    this.commandPaletteOpen.set(false);
    this.commandQuery.set('');
    this.log('INFO', `Command executed: ${item.label}`, 'command-palette');
    this.openFile(item.file, item.type);
    return item.file;
  }

  log(level: WorkspaceLogLevel, message: string, context?: string): void {
    const next: TerminalLog = {
      id: Date.now() + Math.floor(Math.random() * 1000),
      level,
      message,
      context
    };

    this.terminalLogs.update((logs) => [...logs.slice(-7), next]);
  }
}
