"use client";

import { useState, useEffect, useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import Navbar from "../../Folder/NavBardesign";
import Skeleton from "./skeleton"; 
import { PhoneCall, MessageCircle } from "lucide-react";
import { Row, Col } from "react-bootstrap";
import Link from "next/link";

const Macthsearch = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [shortlisted, setShortlisted] = useState(false);

  const queryParams = useMemo(() => searchParams.toString(), [searchParams]);

  useEffect(() => {
    const controller = new AbortController();
    const signal = controller.signal;

    const fetchFilteredData = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(`/api/Filterapi?${queryParams}`, { signal });

        if (!response.ok) throw new Error(`Failed to fetch data. Status: ${response.status}`);

        const data = await response.json();
        setFilteredUsers(data?.data || data);
      } catch (error) {
        if (error.name !== "AbortError") {
          setError(error.message);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchFilteredData();

    return () => controller.abort();
  }, [queryParams]);


  return (
    <div>
      <Navbar />
      <div className="container mx-auto p-4">
        {loading && <p>Loading...</p>}
        {error && <p className="text-red-500">Error: {error}</p>}
        {filteredUsers.length === 0 && !loading && !error && <p> Loading .......</p>}

        {!loading &&
          !error &&
          filteredUsers.map((user, index) => (
            <div
              key={index}
              className="max-w-2xl mx-auto bg-white rounded-lg shadow-md p-4 border border-gray-200 dark:bg-gray-800 dark:border-gray-700 mb-4"
            >
              <div className="flex flex-col md:flex-row gap-4">
                <div className="relative w-full md:w-48 overflow-hidden rounded-lg">
                  {user.image_url ? (
                                        <Link href={`/Matches/${user.Rigsternumber}`}>

                    <Image
                      className="w-full h-auto rounded-lg object-cover aspect-[3/4]"
                      src={user.image_url?.[0] || "/default-image.jpg"}
                      alt="User Profile"
                      width={500}
                      height={667}
                    />
                    </Link>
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
                  <Row>
                    <Col>
                      <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                        {user.convenient_name || <Skeleton width={120} />}
                      </h2>
                      <p className="text-sm text-gray-500">
                        {user.Rigsternumber
                          ? `${user.Rigsternumber} | Last seen few hours ago`
                          : <Skeleton width={180} />}
                      </p>
                      <ul className="mt-2 text-sm text-gray-700 dark:text-gray-300 space-y-1">
                        {user.ubd_age ? (
                          <>
                            <li>
                              {user.ubd_age} Yrs, {user.ubd_height}
                            </li>
                            <li>{user.cast}</li>
                            <li>
                              {user.Higher_education},{user.employee_type}
                            </li>
                            
                            <li>
                              {user.ei_city}, Tamil Nadu
                            </li>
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
                    </Col>
                  </Row>
                </div>

                <div className="flex md:flex-col items-center space-x-4 md:space-x-0 md:space-y-2">
                  <PhoneCall className="w-6 h-6 text-orange-500 cursor-pointer" />
                  <MessageCircle className="w-6 h-6 text-green-500 cursor-pointer" />
                </div>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};

export default Macthsearch;
