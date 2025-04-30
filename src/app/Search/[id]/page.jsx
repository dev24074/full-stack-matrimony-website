'use client';

import { useEffect, useState } from 'react';
import { PhoneCall, MessageCircle } from 'lucide-react';
import Image from 'next/image';
import { Col, Row } from 'react-bootstrap';
import { useParams } from 'next/navigation';
import Navbar from '@/app/Folder/NavBardesign';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

export default function UserProfileDesign() {
  const [shortlisted, setShortlisted] = useState(false);
  const [userdata, setUserdata] = useState(null);
  const [filters, setFilters] = useState({ age: '', caste: '', religion: '' }); // Filters
  const { id } = useParams();

  useEffect(() => {
    if (!id) {
      console.warn("User ID is missing from URL");
      return;
    }

    const fetchData = async () => {
      try {
        console.log("Fetching data for ID:", id);
        const queryParams = new URLSearchParams({
          register_number: id,
          age: filters.age || '',
          caste: filters.caste || '',
          religion: filters.religion || ''
        });

        const response = await fetch(`/api/AlldetailsUser?${queryParams}`);
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Failed to fetch user data");
        }

        setUserdata(data.data);
      } catch (error) {
        console.error("Error fetching user data:", error.message);
      }
    };

    fetchData();
  }, [id, filters]); // Refetch when filters change

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  return (
    <>
      <Navbar />
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-md p-4 border border-gray-200 dark:bg-gray-800 dark:border-gray-700">
      

        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative w-full md:w-48 overflow-hidden rounded-lg">
            {userdata ? (
              <Image
                className="w-full h-auto rounded-lg object-cover aspect-[3/4]"
                src={userdata.image_url?.[0] || "/default-image.jpg"}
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
              className="absolute top-2 right-2 bg-white text-xs font-medium px-2 py-1 rounded shadow">
              {shortlisted ? 'Shortlisted' : 'Shortlist'}
            </button>
          </div>
          <div className="flex-1">
            <Row>
              <Col>
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {userdata ? userdata.convenient_name : <Skeleton width={120} />}
                </h2>
                <p className="text-sm text-gray-500">
                  {userdata ? `${userdata.Rigsternumber} | Last seen few hours ago` : <Skeleton width={180} />}
                </p>
                <ul className="mt-2 text-sm text-gray-700 dark:text-gray-300 space-y-1">
                  {userdata ? (
                    <>
                      <li>{userdata.ubd_age} Yrs, {userdata.ubd_height}</li>
                      <li>{userdata.cast}</li>
                      <li>{userdata.Higher_education}, {userdata.employee_type}</li>
                      <li>{userdata.ei_city}, Tamil Nadu</li>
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
    </>
  );
}
