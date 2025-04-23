import React from "react";
import { useRecoilValue } from "recoil";
import { authState } from "../store/atoms/authAtom";

const PartOfDisplay: React.FC = () => {
  const auth = useRecoilValue(authState);
  
  return (
    <div>
      <p>Part Of: {auth.partOf ?? "Not set"}</p>
    </div>
  );
};

export default PartOfDisplay;
