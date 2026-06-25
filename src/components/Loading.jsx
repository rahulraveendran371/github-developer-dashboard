import { ImSpinner8 } from "react-icons/im";

function Loading() {
  return (
    <div className="flex justify-center mt-10">
      <ImSpinner8 className="text-5xl text-blue-600 animate-spin" />
    </div>
  );
}

export default Loading;