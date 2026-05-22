import Papa from "papaparse";
import csvFile from "./datacatalog.csv?raw";

export interface Field {
  name: string;
  description?: string;
}

export interface Dataset {
  category: string;
  categoryDescription?: string;
  title: string;
  description: string;
  reportingLevel: string;
  lastModified?: string;
  fileLabel?: string;
  fileUrl?: string;
  fields: Field[];
}

type DatacatalogCsvRow = {
  category?: string;
  categoryDescription?: string;
  title?: string;
  description?: string;
  reportingLevel?: string;
  lastModified?: string;
  fileLabel?: string;
  fileUrl?: string;
  fields?: string;
};

function parseFields(value = ""): Field[] {
  return value
    .split(";")
    .map((item) => {
      const [name, description] = item.split("|");

      return {
        name: name?.trim(),
        description: description?.trim(),
      };
    })
    .filter((field): field is Field => Boolean(field.name));
}

const parsed = Papa.parse<DatacatalogCsvRow>(csvFile, {
  header: true,
  skipEmptyLines: true,
});

export const datacatalog: Dataset[] = parsed.data.map((row) => ({
  category: row.category?.trim() ?? "",
  categoryDescription: row.categoryDescription?.trim() || undefined,
  title: row.title?.trim() ?? "",
  description: row.description?.trim() ?? "",
  reportingLevel: row.reportingLevel?.trim() ?? "",
  lastModified: row.lastModified?.trim() || undefined,
  fileLabel: row.fileLabel?.trim() || undefined,
  fileUrl: row.fileUrl?.trim() || undefined,
  fields: parseFields(row.fields),
}));

export const datasets = datacatalog;
