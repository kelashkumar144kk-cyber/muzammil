const courses = [
 {id:1,title:"Complete Web Development",category:"Development",instructor:"Sarah Ahmed",price:"Free",duration:"6 weeks",level:"Beginner",image:"https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80",description:"Learn HTML, CSS and JavaScript by building responsive websites.",lessons:["Introduction to Web Development","HTML Fundamentals","CSS and Responsive Design","JavaScript Basics","DOM and Events","Build Your First Website"]},
 {id:2,title:"UI/UX Design Essentials",category:"Design",instructor:"Ali Raza",price:"$29",duration:"4 weeks",level:"Beginner",image:"https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=900&q=80",description:"Understand user experience, wireframes, prototypes and visual design.",lessons:["What is UI/UX?","Design Principles","User Research","Wireframing","Prototyping","Portfolio Project"]},
 {id:3,title:"Digital Marketing Masterclass",category:"Marketing",instructor:"Ayesha Khan",price:"$19",duration:"5 weeks",level:"All levels",image:"https://images.unsplash.com/photo- digital-marketing",description:"Explore content strategy, social media, SEO and digital campaigns.",lessons:["Marketing Fundamentals","Audience Research","Social Media Strategy","SEO Basics","Content Planning","Campaign Review"]},
 {id:4,title:"Business Fundamentals",category:"Business",instructor:"Usman Malik",price:"Free",duration:"3 weeks",level:"Beginner",image:"https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=80",description:"Build a foundation in business planning, teamwork and management.",lessons:["Business Basics","Business Models","Planning and Goals","Teamwork","Customer Value","Final Review"]},
 {id:5,title:"JavaScript for Beginners",category:"Development",instructor:"Hassan Noor",price:"$25",duration:"4 weeks",level:"Beginner",image:"https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80",description:"Start programming with variables, functions, arrays and practical projects.",lessons:["Getting Started","Variables and Data Types","Conditions and Loops","Functions","Arrays and Objects","Mini Project"]},
 {id:6,title:"Graphic Design with Canva",category:"Design",instructor:"Mariam Shah",price:"$15",duration:"2 weeks",level:"Beginner",image:"https://images.unsplash.com/photo-1545235617-9465d2a55698?auto=format&fit=crop&w=900&q=80",description:"Create attractive social media graphics, presentations and posters.",lessons:["Design Basics","Color and Typography","Social Media Posts","Presentations","Brand Kit","Final Design"] }
];
// Replace any unavailable sample image URL with a valid course image.
courses[2].image = "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80";

const STORAGE_KEY = "learnhub_enrollments_v1";
let enrollments = loadEnrollments();
let activeCourseId = null;
let courseModal;

function loadEnrollments(){
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; }
  catch(error){ return {}; }
}
function saveEnrollments(){ localStorage.setItem(STORAGE_KEY, JSON.stringify(enrollments)); }
function showPage(page){
  document.getElementById("homePage").classList.toggle("d-none", page !== "home");
  document.getElementById("dashboardPage").classList.toggle("d-none", page !== "dashboard");
  document.querySelectorAll(".nav-link").forEach(a=>a.classList.remove("active"));
  if(page==="home") document.querySelector('.nav-link[href="#courses"]').classList.add("active");
  if(page==="dashboard"){document.querySelectorAll(".nav-link")[2].classList.add("active");renderDashboard();}
  window.scrollTo({top:0,behavior:"smooth"});
}
function renderCourses(){
  const query=document.getElementById("searchInput").value.trim().toLowerCase();
  const category=document.getElementById("categoryFilter").value;
  const filtered=courses.filter(c=>(category==="All"||c.category===category)&&(`${c.title} ${c.instructor} ${c.category}`).toLowerCase().includes(query));
  document.getElementById("courseCount").textContent=`${filtered.length} course${filtered.length===1?"":"s"}`;
  document.getElementById("emptyState").classList.toggle("d-none",filtered.length!==0);
  document.getElementById("courseGrid").innerHTML=filtered.map(c=>`
    <div class="col-md-6 col-lg-4"><article class="course-card">
      <img class="course-image" src="${c.image}" alt="${c.title}" onerror="this.src='https://placehold.co/800x500/eef3ff/4169e1?text=LearnHub+Course'">
      <div class="course-body"><span class="category-tag">${c.category}</span><h3>${c.title}</h3>
      <div class="instructor">By ${c.instructor} · ${c.duration}</div>
      <div class="course-meta"><span class="price">${c.price}</span><span class="instructor">${c.level}</span></div>
      <button class="btn btn-primary" onclick="openCourse(${c.id})">${enrollments[c.id]?"Continue Learning":"View Course"}</button></div>
    </article></div>`).join("");
}
function openCourse(id){
  activeCourseId=id;
  const c=courses.find(x=>x.id===id), enrolled=!!enrollments[id];
  const done=enrollments[id]?.completed||[];
  document.getElementById("modalContent").innerHTML=`
    <div class="modal-header"><h5 class="modal-title" id="modalTitle">${c.title}</h5><button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button></div>
    <img class="modal-course-image" src="${c.image}" alt="${c.title}">
    <div class="modal-body"><span class="category-tag">${c.category}</span><p class="mt-3">${c.description}</p>
    <div class="d-flex flex-wrap gap-3 small text-secondary mb-3"><span>Instructor: ${c.instructor}</span><span>Duration: ${c.duration}</span><span>Level: ${c.level}</span><b class="text-dark">${c.price}</b></div>
    <h6 class="fw-bold">Course lessons</h6>
    <ul class="lesson-list">${c.lessons.map((l,i)=>`<li>${enrolled?`<input type="checkbox" aria-label="Complete ${l}" ${done.includes(i)?"checked":""} onchange="toggleLesson(${id},${i},this.checked)">`:"<span>○</span>"}<span>${l}</span></li>`).join("")}</ul>
    <div class="d-flex justify-content-between align-items-center gap-3 flex-wrap"><span class="small text-secondary">${enrolled?`${done.length} of ${c.lessons.length} lessons completed`:"Enroll to track your progress."}</span>
    ${enrolled?`<button class="btn btn-primary" data-bs-dismiss="modal" onclick="showPage('dashboard')">Go to Dashboard</button>`:`<button class="btn btn-primary" onclick="enroll(${id})">Enroll Now</button>`}</div></div>`;
  courseModal.show();
}
function enroll(id){
  enrollments[id]={completed:[]};saveEnrollments();courseModal.hide();renderCourses();renderDashboard();toast("You are enrolled! Start learning now.");openCourseAfterClose(id);
}
function openCourseAfterClose(id){setTimeout(()=>openCourse(id),350);}
function toggleLesson(id,index,checked){
  if(!enrollments[id]) return;
  let done=enrollments[id].completed;
  if(checked&&!done.includes(index))done.push(index);
  if(!checked)done=done.filter(x=>x!==index);
  enrollments[id].completed=done;saveEnrollments();
  const c=courses.find(x=>x.id===id);
  const note=document.querySelector("#modalContent .modal-body .small.text-secondary");
  if(note)note.textContent=`${done.length} of ${c.lessons.length} lessons completed`;
  toast("Learning progress saved.");
}
function renderDashboard(){
  const enrolled=courses.filter(c=>enrollments[c.id]);
  const totalLessons=enrolled.reduce((n,c)=>n+c.lessons.length,0);
  const completed=enrolled.reduce((n,c)=>n+enrollments[c.id].completed.length,0);
  document.getElementById("enrolledCount").textContent=enrolled.length;
  document.getElementById("completedCount").textContent=completed;
  document.getElementById("overallProgress").textContent=totalLessons?Math.round(completed/totalLessons*100)+"%":"0%";
  document.getElementById("dashboardEmpty").classList.toggle("d-none",enrolled.length>0);
  document.getElementById("dashboardGrid").innerHTML=enrolled.map(c=>{
    const done=enrollments[c.id].completed.length,pct=Math.round(done/c.lessons.length*100);
    return `<div class="col-lg-6"><div class="course-card p-3"><div class="d-flex gap-3 align-items-center"><img src="${c.image}" alt="" style="width:115px;height:95px;object-fit:cover;border-radius:12px"><div><span class="category-tag">${c.category}</span><h3 class="fs-6 fw-bold mt-2 mb-1">${c.title}</h3><small class="text-secondary">${done}/${c.lessons.length} lessons complete</small></div></div>
      <div class="d-flex justify-content-between mt-4 mb-2 small fw-bold"><span>Course progress</span><span>${pct}%</span></div><div class="progress"><div class="progress-bar" style="width:${pct}%"></div></div>
      <button class="btn btn-primary mt-3" onclick="openCourse(${c.id})">Continue Learning</button></div></div>`;
  }).join("");
}
function toast(message){
  document.getElementById("toastMessage").textContent=message;
  bootstrap.Toast.getOrCreateInstance(document.getElementById("appToast"),{delay:2500}).show();
}
document.addEventListener("DOMContentLoaded",()=>{
  courseModal=new bootstrap.Modal(document.getElementById("courseModal"));
  document.getElementById("searchInput").addEventListener("input",renderCourses);
  document.getElementById("categoryFilter").addEventListener("change",renderCourses);
  renderCourses();renderDashboard();
});