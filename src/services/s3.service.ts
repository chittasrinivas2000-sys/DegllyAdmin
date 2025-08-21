import axios from "axios";
import { store } from "../store";

export interface BaseAPIResponse {
  message: string;
  code: string;
  success: boolean;
}

export interface S3SignRequest {
  file_name: string;
  file_type: string;
}

export interface S3SignResponse extends BaseAPIResponse {
  data: {
    signedRequest: string;
    path: string;
  };
}

const url = import.meta.env.VITE_IMAGE_BASE + "/s3/sign";

export function sign(body: S3SignRequest): Promise<any> {
  const state: any = store.getState();
  const persistedReducer: any = state.persistedReducer;
  const headers = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${persistedReducer.auth.token}`,
  };
  return axios.post(url, body, { headers });
}

export function uploadImage(image: File, requestURL: string): Promise<any> {
  // const headers = {
  //   "Content-Type": image?.type,
  // };

  return axios.put(requestURL, image);
}

export const S3Service = {
  sign,
  uploadImage,
};
