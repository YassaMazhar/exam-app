import axios from "axios";

export async function getAllSubject({token}) {
  const options = {
    url: "https://exam.elevateegy.com/api/v1/subjects",
    method: "GET",
    headers: {
      token: token,
    },
  };
  const { data } = await axios.request(options);
  return data;
}
