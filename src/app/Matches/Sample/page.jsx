"use client";
import { useState } from "react";
import Image from "next/image";
import Skeleton from "react-loading-skeleton";
import { toast } from "react-toastify";

const UserList = ({ userdata, registerNumber, GetGender }) => {
  const [shortlisted, setShortlisted] = useState(false);

  const BlockedUser = async (blockedUserId) => {
    const formData = new FormData();
    formData.append("blocked_user_id", blockedUserId);
    formData.append("blocked_person_user_id", registerNumber);
    formData.append("UserStatus", "Blocked");

    try {
      const response = await fetch("/api/BlockedUser", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (response.ok) {
        toast.success("User blocked successfully!");
      } else {
        toast.error(result.error || "Failed to block user.");
      }
    } catch (error) {
      toast.error("Error: " + error.message);
    }
  };

  return (
    <div>
      {userdata
        .filter((user) => user.register_number !== registerNumber && user.gender !== GetGender)
        .map((user, index) => (
          <div
            key={index}
            className="max-w-2xl mx-auto bg-white rounded-lg shadow-md p-4 border border-gray-200 dark:bg-gray-800 dark:border-gray-700 mb-4"
          >
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative w-full md:w-48 overflow-hidden rounded-lg">
                {user.image_url ? (
                  <Image
                    className="w-full h-auto rounded-lg object-cover aspect-[3/4]"
                    src={user.image_url?.[0] || "/default-image.jpg"}
                    alt="User Profile"
                    width={500}
                    height={667}
                  />
                ) : (
                  <Skeleton height={200} width={150} />
                )}
                <span className="absolute top-2 left-2 bg-yellow-400 text-xs font-semibold text-white px-2 py-1 rounded">
                  NEWLY JOINED
                </span>
                <button
                  onClick={() => setShortlisted(!shortlisted)}
                  className="absolute top-2 right-2 bg-white text-xs font-medium px-2 py-1 rounded shadow"
                >
                  {shortlisted ? "Shortlisted" : "Shortlist"}
                </button>
              </div>
              <div className="flex-1">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {user.convenient_name || <Skeleton width={120} />}
                </h2>
                <p className="text-sm text-gray-500">
                  {user.register_number ? `${user.register_number} | Last seen few hours ago` : <Skeleton width={180} />}
                </p>
                <ul className="mt-2 text-sm text-gray-700 dark:text-gray-300 space-y-1">
                  {user.age ? (
                    <>
                      <li>{user.age} Yrs, {user.height}</li>
                      <li>{user.cast}</li>
                      <li>{user.Higher_education}, {user.employee_type}</li>
                      <li>{user.contact_city}, Tamil Nadu</li>
                    </>
                  ) : (
                    <>
                      <Skeleton width={180} />
                      <Skeleton width={100} />
                      <Skeleton width={150} />
                      <Skeleton width={130} />
                    </>
                  )}
                </ul>
                <div className="mt-4 flex items-center space-x-2">
                  <button
                    className="px-4 py-2 bg-gray-300 text-gray-800 text-sm rounded-lg"
                    onClick={() => BlockedUser(user.register_number)}
                  >
                    Don't Show
                  </button>
                  <button className="px-4 py-2 bg-orange-500 text-white text-sm rounded-lg">
                    Send Interest
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
    </div>
  );
};

export default UserList;
