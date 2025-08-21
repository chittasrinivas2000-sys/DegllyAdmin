import moment from "moment";

export const roundToDecimal = (number: any) => {
  return Number(number.toFixed(2));
};

export const dateFormate = (date: any) => {
  const updateDate = moment(date);
  return updateDate.format("YYYY-MM-DD");
};

export const removeHtmlTags = (input: string) => {
  if (!input) return "";

  const parser = new DOMParser();
  const decodedString =
    parser.parseFromString(input, "text/html").body.textContent || "";

  return decodedString.replace(/<\/?[^>]+(>|$)/g, "").trim();
};

export const getFileNameFromUrl = (url: any) => {
  const urlParts = url.split("/");
  const imageName = urlParts[urlParts.length - 1];
  return imageName;
};


export const stripHtmlTags = (html: string): string => {
  const tempDiv = document.createElement("div");
  tempDiv.innerHTML = html;
  return tempDiv.textContent || tempDiv.innerText || "";
};