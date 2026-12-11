import { doc, setDoc } from "firebase/firestore";
import { db } from "../SDK/firebase";

export const saveUser = async (
  uid: string,
  username: string,
  email: string,
) => {
  const data = {
    uid,
    username,
    email,
    profilePicture: "",
    createdAt: new Date(),
  };

  await setDoc(doc(db, "users", uid), data);
};
