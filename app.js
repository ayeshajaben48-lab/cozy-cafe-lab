
//1
const titleElement =document.getElementById("main-title")
titleElement.textContent=("Welcome to the Cozy Cafe")
titleElement.style.textAlign = 'center';

2//

const colorButton = document.querySelector('#bg-color-btn'); 
colorButton.addEventListener('click', function() {
    document.body.style.backgroundColor = 'pink';
    
});

3//
const pEl =document.getElementById("quote-of-the-day")
pEl.textContent="Life Happens, coffee helps."

4//
const highlights = document.querySelectorAll(".highlight-title");
highlights.forEach(function(el) {
    el.style.fontStyle='italic'

});

5//
const pastMenuEl=document.getElementById("past-menu-items")
const newItemEl=document.createElement("li")
newItemEl.textContent=("Rose cake")
pastMenuEl.appendChild(newItemEl)

6//
const specialtiesEl=document.getElementById("cafe-specialties")
const newSpecialtiesEl=document.createElement("li")
newSpecialtiesEl.textContent=("New Karak Tea is On Offer")
specialtiesEl.appendChild(newSpecialtiesEl)

7//
const blogEl =document.createElement("div")
blogEl.className="blog-post"

const titleEl=document.createElement("h3")
titleEl.textContent=("Karak Tea Tasting Event")
blogEl.appendChild(titleEl)

const textEl=document.createElement("p")
textEl.textContent=("Event was very good we tried different varities of karak like with cardamon, with safron etc")
blogEl.appendChild(textEl)

const blogsSection = document.getElementById("blogs");
blogsSection.appendChild(blogEl);