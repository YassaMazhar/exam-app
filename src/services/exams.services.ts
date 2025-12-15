import axios from "axios";

export async function getAllExams({ token }) {
  const options = {
    url: `https://exam.elevateegy.com/api/v1/exams`,
    method: "GET",
    headers: {
      token: token,
    },
  };
  const { data } = await axios.request(options);
  return data;
}
