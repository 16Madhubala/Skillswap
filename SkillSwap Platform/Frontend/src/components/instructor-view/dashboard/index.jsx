import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useState, useEffect } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { DollarSign, Users } from "lucide-react";

function InstructorDashboard({ listOfCourses }) {
  const [storedStudentList, setStoredStudentList] = useState([]);
  const [totalStudents, setTotalStudents] = useState(0);
  const [totalProfit, setTotalProfit] = useState(0);

  useEffect(() => {
    // Retrieve all stored payment details
    const storedPaymentDetails = JSON.parse(localStorage.getItem("paymentDetails")) || [];
  
    if (Array.isArray(storedPaymentDetails)) {
      // Total students is the number of records
      setTotalStudents(storedPaymentDetails.length);
  
      // Calculate total profit by summing all course amounts
      const totalRevenue = storedPaymentDetails.reduce(
        (acc, payment) => acc + (parseFloat(payment.courseamount) || 0), 
        0
      );
  
      setTotalProfit(totalRevenue);
    }
  }, []);
  
  

  useEffect(() => {
    // Retrieve stored payment details from localStorage
    const storedPaymentDetails = JSON.parse(localStorage.getItem("paymentDetails")) || [];
  
    // Ensure storedPaymentDetails is an array and update state
    if (Array.isArray(storedPaymentDetails)) {
      setStoredStudentList(
        storedPaymentDetails.map((payment) => ({
          courseTitle: payment.courseName,
          studentName: payment.studentName,
          studentEmail: payment.studentEmail,
          courseamount: payment.courseamount,
        }))
      );
    }
  }, []);
  

  // ✅ Prevents errors if listOfCourses is missing or not an array
  if (!listOfCourses || !Array.isArray(listOfCourses)) {
    return <div>No courses available</div>;
  }

  // 📌 Function to calculate total students, revenue, and student list
  function calculateTotalStudentsAndProfit() {
    // Retrieve payment details from localStorage
    const storedPaymentDetails = JSON.parse(localStorage.getItem("paymentDetails")) || {};
  
    return listOfCourses.reduce(
      (acc, course) => {
        const studentCount = course.students ? course.students.length : 0;
        acc.totalStudents += studentCount;
        acc.totalProfit += course.pricing * studentCount;
  
        if (course.students) {
          course.students.forEach((student) => {
            acc.studentList.push({
              courseTitle: course.title,
              studentName: student.studentName || storedPaymentDetails.studentName,
              studentEmail: student.studentEmail || storedPaymentDetails.studentEmail,
              courseamount: student.courseamount || storedPaymentDetails.courseamount,
            });
          });
        }
  
        return acc;
      },
      { totalStudents: 0, totalProfit: 0, studentList: [] }
    );
  }
  
  // Call function and log the result
  const result = calculateTotalStudentsAndProfit();
  console.log(result);
  

  // ✅ Store calculated values in variables (avoids multiple function calls)
  // const { totalStudents, totalProfit, studentList } = calculateTotalStudentsAndProfit();

  // 📌 Configuration for dashboard cards
  const config = [
    { icon: Users, label: "Total Students", value: totalStudents },
    { icon: DollarSign, label: "Total Revenue", value: `$${totalProfit.toFixed(2)}` }, // Display total revenue
  ];
  
  

  return (
    <div>
      {/* 📌 Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {config.map((item, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{item.label}</CardTitle>
              <item.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{item.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* 📌 Students List Table */}
      <Card>
        <CardHeader>
          <CardTitle>Students List</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table className="w-full">
              <TableHeader>
                <TableRow>
                  <TableHead>Course Name</TableHead>
                  <TableHead>Student Name</TableHead>
                  <TableHead>Student Email</TableHead>
                  <TableHead>Amount</TableHead>
                </TableRow>
              </TableHeader>
             <TableBody>
  {storedStudentList.length > 0 ? (
    storedStudentList.map((studentItem, index) => (
      <TableRow key={index}>
        <TableCell className="font-medium">{studentItem.courseTitle}</TableCell>
        <TableCell>{studentItem.studentName}</TableCell>
        <TableCell>{studentItem.studentEmail}</TableCell>
        <TableCell>{studentItem.courseamount}</TableCell>
      </TableRow>
    ))
  ) : (
    <TableRow>
      <TableCell colSpan="3" className="text-center py-4">
        No students enrolled yet
      </TableCell>
    </TableRow>
  )}
</TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default InstructorDashboard;
