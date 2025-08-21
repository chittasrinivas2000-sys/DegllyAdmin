import axios from "axios";
import config from "../config/config";
import { store } from "../store";

// const upload = (file: any) => {
//   let bodyFormData = new FormData();
//   bodyFormData.append("image", file);
//   return axios({
//     method: "post",
//     url: `${config.api.base}/${config.api.url.media}`,
//     data: bodyFormData,
//     headers: {
//       "Content-Type": "multipart/form-data",
//       authorization: `Bearer ${
//         store.getState().persistedReducer.auth.tokens?.access.token
//       }`,
//     },
//   });
// };

const upload = (file: any) => {
  const reader = new FileReader();
  reader.onload = () => {};
  reader.readAsDataURL(file);
  let bodyFormData = new FormData();
  bodyFormData.append("avatar", file);
  return axios({
    method: "post",
    url: `${config.api.base}/${config.api.url.media}`,
    data: bodyFormData,
    headers: {
      "Content-Type": "multipart/form-data",
      authorization: `Bearer ${
        store.getState().persistedReducer.auth.tokens?.access.token
      }`,
    },
  });
};

export const mediaService = {
  upload,
};
