import React from "react";

const StudentProfile = ({ student }) => {
  return (
    <div>
      <section className="profile-card">
        <img src={student.avatar} alt={`${student.name}'s avatar`}></img>
        <div className="">
          <h2>{student.fullName}</h2>
          <p>Student Profile Card</p>
          <p>
            <p>Student ID:</p>
            <p>{student.studentId}</p>
          </p>
        </div>
      </section>
      <section>
        <div>Information</div>
        <div>
          {student.fullName} {"("}
          {student.studentId}
          {")"}-- class {student.className} subject {student.subject}.
        </div>
        <div>
          <p>Class:</p>
          <p>{student.className}</p>
        </div>
        <div>
          <p>Subject:</p>
          <p>{student.subject}</p>
        </div>
        <div>
          <div>Hobbies</div>
          <div>
            {student.hobbies.map((hobby) => (
              <p key={hobby}>{hobby}</p>
            ))}
          </div>
        </div>
      </section>
      <section>
        <h2>Current Student Status</h2>
        <p></p>
        {/* <button>Switch to {isOnline ? "Offline" : "Online"}</button> */}
      </section>
    </div>
  );
};

export default StudentProfile;
