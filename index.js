

Js
// Mock Database (in a real app, this comes  from a database API)
const studentData = {
 "GGA-001":{
   name: "Abebe Kebeda ",
  results : [
  {subject: "Mathematics", score: 85 },
  {subject: "English", score: 78 },
  {subject: "Afaan oromo", score: 92 },
  {subject: "ICT", score: 88 },  
 ]
   
}   
  
  "GGA-002": {
    name: 'Chala Tolosa",
	results: [
	{subject: "Mathematics", score: 45 },
	{subject: "English", score: 55 },
	{subject: "Afaan Oromo", score: 60 },
	{subject: "ICT", score: 50 }, 
  ]
 
}

};



  function getGrade(score) {
  if (score >= 90) return "A"
  if (score >= 80) return "B"
  if (score >= 70) return "C"
  if (score >= 50) return "D"
  const avg = total / student.reuslt.length;
  
  document.getElementByld('average').innerText = avg.toFixed(2) +"%"
  
  
  
  const statusEI = document.getElementByld('status');
  statusEI.innerText = avg>=50 ? "PROMOTED" : "FAILD";
  statusEI.className = avg >=50 ? "pass";
  
  
  } else {
     
	    alert(Student ID not Found. please try again. ");
		
		
	}
}



 
   function goBack() {
     document.getElementByld('login-section').classList.remove('hidden')
	 document.getElementByld('result-section').classList.add('hidden')
	 
	 
}
	 
  
   
  