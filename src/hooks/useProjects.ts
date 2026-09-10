import { useContext } from "react";
import { ProjectContext } from "../context/ProjectContext";

export function useProjects() {
    return useContext(ProjectContext);
}