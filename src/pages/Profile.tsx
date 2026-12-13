import { useState, type ChangeEvent, type FormEvent } from "react";
import Button from "../components/Button";

function Profile() {
  const [username, setUsername] = useState("");
  const [preview, setPreview] = useState<string | null>(null);
  const [fileName, setFileName] = useState("");

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFileName(file.name);
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Handle profile save logic here (e.g., upload to Firebase Storage / update profile)
    console.log("Profile saved:", { username, fileName });
    alert("Profile saved!");
  };

  return (
    <div className="flex items-center justify-center min-h-screen p-6">
      <div className="bg-white w-full max-w-md p-6 rounded-2xl border border-gray-200 flex flex-col gap-6">
        <div>
          <h1 className="text-2xl font-semibold text-[#003B1B]">Profile</h1>
          <p className="text-sm text-slate-600 mt-1">
            Update your username and profile photo.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {/* Profile photo */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-slate-700">
              Profile photo
            </label>

            <div className="flex items-center gap-4">
              <div className="w-20 h-20 rounded-full bg-gray-100 border border-gray-200 overflow-hidden flex items-center justify-center text-gray-400 text-sm">
                {preview ? (
                  <img
                    src={preview}
                    alt="Profile preview"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span>Photo</span>
                )}
              </div>

              <div className="flex flex-col gap-1">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="block w-full text-sm text-slate-600 file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:bg-[#e1e9e1] file:text-[#003B1B] file:font-medium hover:file:bg-[#d3e0d3] cursor-pointer"
                />
                {fileName && (
                  <p className="text-xs text-slate-500 truncate max-w-[220px]">
                    {fileName}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Username */}
          <div className="flex flex-col gap-2">
            <label
              htmlFor="username"
              className="text-sm font-medium text-slate-700"
            >
              Username
            </label>
            <input
              id="username"
              type="text"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              className="border border-gray-200 px-4 py-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#003B1B]/20"
            />
          </div>

          <Button type="submit">Save profile</Button>
        </form>
      </div>
    </div>
  );
}

export default Profile;
