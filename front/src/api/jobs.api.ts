import { http } from "./http";
import type {
  CreateJobDto,
  CreateJobResponse,
  GetJobByIdResponse,
  GetJobsResponse,
} from "./jobs.types";

export const jobsApi = {
  create(dto: CreateJobDto, showLoader = true) {
    return http
      .post<CreateJobResponse>("", dto, { showLoader })
      .then((r) => r.data);
  },

  getAll(showLoader = true) {
    return http.get<GetJobsResponse>("", { showLoader }).then((r) => r.data);
  },

  getById(id: string, showLoader = true) {
    return http
      .get<GetJobByIdResponse>(`/${id}`, { showLoader })
      .then((r) => r.data);
  },

  cancel(id: string, showLoader = true) {
    return http.delete(`/${id}`, { showLoader });
  },
};
