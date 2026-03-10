import API from "./axios";

export const registerUserApi = (data: any) => API.post("/auth-register", data);
export const loginUserApi = (data: any) => API.post("/auth-login", data);
export const getAllUserApi = () => API.get("/auth-users");
export const createQuestionApi = (data: any) => API.post("/create-question", data);

export const getQuestionsApi = (examId: string, section: string) => {
    let url = `/all-question?examId=${examId}`;

    if (section) {
        url += `&section=${section}`;
    }
    return API.get(url);
};

export const createExamApi = (data: any) => API.post("/create-exam", data);
export const getAllExamApi = () => API.get("/all-exam");
export const getActiveExamApi = () => API.get("/active-exam");

export const createTopicApi = (data: any) => API.post("/create-topic", data);

export const getTopicApi = (examId?: string, section?: string) => {
    let url = `/all-topic`;
    if (examId) {
        url += `?examId=${examId}`;
        if (section)
            url += `&section=${section}`;
    } else if (section) {
        url += `?&section=${section}`;
    }

    return API.get(url);
};

export const saveAnswerApi = (data: any) => API.post("/save-answer", data);

