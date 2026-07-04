export type TaskPriority = "high" | "medium" | "low";

export const getPriorityLabel = (priority?: TaskPriority | string | null) => {
  switch (priority) {
    case "high":
      return "High";
    case "low":
      return "Low";
    case "medium":
    default:
      return "Medium";
  }
};

export const getPriorityColor = (priority?: TaskPriority | string | null) => {
  switch (priority) {
    case "high":
      return "#ff5c5c";
    case "low":
      return "#3ecf8e";
    case "medium":
    default:
      return "#ffb347";
  }
};
