
import React, { useState, useContext, useEffect } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import CourseCurriculum from '@/components/instructor-view/courses/add-new-course/course-curriculum';
import CourseLanding from '@/components/instructor-view/courses/add-new-course/course-landing';
import CourseSettings from '@/components/instructor-view/courses/add-new-course/course-settings';
import { InstructorContext } from '@/context/instructor-context';
import { AuthContext } from '@/context/auth-context';
import { addNewCourseService, updateCourseByIdService } from '@/services';
import { useNavigate, useParams } from 'react-router-dom';

function AddNewCoursePage() {
  const { auth } = useContext(AuthContext);
  const {
    courseLandingFormData,
    courseCurriculumFormData,
    courseSettingsFormData,
    setCourseLandingFormData,
    setCourseCurriculumFormData,
    setCourseSettingsFormData,
    currentEditedCourseId,
    setCurrentEditedCourseId,
  } = useContext(InstructorContext);

  const navigate = useNavigate();
  const params = useParams();

  useEffect(() => {
    if (params?.courseId) {
      setCurrentEditedCourseId(params.courseId);
    }
  }, [params]);

  const isFormValid = () => {
    return true;
  };

  const handleSubmit = async () => {
    if (!isFormValid()) {
      return;
    }

    const courseData = {
      instructorId: auth?.user?._id,
      instructorName: auth?.user?.userName,
      date: new Date(),
      ...courseLandingFormData,
      curriculum: courseCurriculumFormData,
      settings: courseSettingsFormData,
      students: [],
      isPublished: true,
    };

    let response;
    if (currentEditedCourseId) {
      response = await updateCourseByIdService(currentEditedCourseId, courseData);
      console.log("Demo-1",response );
    } else {
      response = await addNewCourseService(courseData);
      console.log("Demo-2", response);
    }

    if (response?.success) {
      navigate(-1);
    } else {
      // Handle submission error
    }
  };

  return (
    <div className="container mx-auto p-4">
      <div className="flex justify-between">
        <h1 className="text-3xl font-extrabold mb-5">Create a new course</h1>
        <Button
          disabled={!isFormValid()}
          className="text-sm tracking-wider font-bold px-8"
          onClick={handleSubmit}
        >
          SUBMIT
        </Button>
      </div>
      <Card>
        <CardContent>
          <div className="container mx-auto p-4">
            <Tabs defaultValue="curriculum" className="space-y-4">
              <TabsList>
                <TabsTrigger value="curriculum">Curriculum</TabsTrigger>
                <TabsTrigger value="course-landing-page">Course Landing Page</TabsTrigger>
                <TabsTrigger value="settings">Settings</TabsTrigger>
              </TabsList>
              <TabsContent value="curriculum">
                <CourseCurriculum />
              </TabsContent>
              <TabsContent value="course-landing-page">
                <CourseLanding />
              </TabsContent>
              <TabsContent value="settings">
                <CourseSettings />
              </TabsContent>
            </Tabs>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default AddNewCoursePage;
