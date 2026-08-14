import type { ComponentType } from "react";
import type { ToolId } from "../data/tools";
import TerminalApp from "./TerminalApp";
import WeatherApp from "./WeatherApp";
import ResearchApp from "./ResearchApp";
import MemoryApp from "./MemoryApp";
import FilesApp from "./FilesApp";
import BrowserApp from "./BrowserApp";
import CodeApp from "./CodeApp";
import CalendarApp from "./CalendarApp";
import EmailApp from "./EmailApp";
import SystemApp from "./SystemApp";
import NetworkApp from "./NetworkApp";
import ProjectsApp from "./ProjectsApp";
import NotesApp from "./NotesApp";

export const APP_COMPONENTS: Record<ToolId, ComponentType> = {
  terminal: TerminalApp,
  weather: WeatherApp,
  research: ResearchApp,
  memory: MemoryApp,
  files: FilesApp,
  browser: BrowserApp,
  code: CodeApp,
  calendar: CalendarApp,
  email: EmailApp,
  system: SystemApp,
  network: NetworkApp,
  projects: ProjectsApp,
  notes: NotesApp,
};
