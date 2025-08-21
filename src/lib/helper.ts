// Query URL helper
export const getQueryURL = (
  baseUrl: string,
  data: Record<string, any> = {}
): string => {
  const filteredData: Record<string, any> = Object.entries(data).reduce(
    (acc, [key, value]) => {
      if (
        value !== undefined &&
        ((typeof value === "string" && value !== "") ||
          (typeof value === "number" && value !== 0) ||
          typeof value === "boolean" ||
          (typeof value === "object" && Object.keys(value).length > 0))
      ) {
        acc[key] = value;
      }
      return acc;
    },
    {} as Record<string, any>
  );

  if (Object.keys(filteredData).length === 0) {
    return baseUrl;
  }

  const params = new URLSearchParams(filteredData).toString();
  return `${baseUrl}?${params}`;
};

// remove empty values
export const removeEmptyValues = (obj: {
  [key: string]: any;
}): { [key: string]: any } => {
  const cleanedObj: { [key: string]: any } = {};

  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      const value = obj[key];

      if (
        value === null ||
        value === undefined ||
        (typeof value === "string" && value.trim() === "") ||
        (Array.isArray(value) && value.length === 0) ||
        value === 0 ||
        value === false
      ) {
        continue;
      }

      if (typeof value === "object" && !Array.isArray(value)) {
        const nestedCleanedObj = removeEmptyValues(value);

        if (Object.keys(nestedCleanedObj).length > 0) {
          cleanedObj[key] = nestedCleanedObj;
        }
      } else {
        cleanedObj[key] = value;
      }
    }
  }

  return cleanedObj;
};

export function formatDate(
  dateStr: string,
  format: string = "yyyy-MM-dd HH:mm:ss"
): string {
  try {
    const date = new Date(dateStr);

    if (isNaN(date.getTime())) {
      return "Invalid date";
    }

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");
    const seconds = String(date.getSeconds()).padStart(2, "0");

    return format
      .replace("yyyy", year.toString())
      .replace("MM", month)
      .replace("dd", day)
      .replace("HH", hours)
      .replace("mm", minutes)
      .replace("ss", seconds);
  } catch (error) {
    console.error("Date formatting error:", error);
    return "Date unknown";
  }
}

export function parseUrl(url: string): {
  protocol: string;
  hostname: string;
  port: string;
  pathname: string;
} {
  try {
    const parsedUrl = new URL(url);

    return {
      protocol: parsedUrl.protocol.replace(":", ""),
      hostname: parsedUrl.hostname,
      port: parsedUrl.port || (parsedUrl.protocol === "https:" ? "443" : "80"),
      pathname: parsedUrl.pathname + "media/**",
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Invalid URL";
    throw new Error(`Failed to parse URL: ${message}`);
  }
}
