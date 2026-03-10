import examModel from "./exam.model"

export const createExamService = async (data: any) => {
    const exam = await examModel.create(data);
    return exam;

}