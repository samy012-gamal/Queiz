import Final from "./final.js";
import Question from "./question.js";

class quize{
  constructor(quizeElement,amount,questions){
    this.quizeElement=quizeElement;
    this.currentElement=document.querySelector(".current");
    this.totalElement=document.querySelector(".total");
    this.finalElement=document.querySelector(".final");
    this.adition=document.querySelector(".adition");
    this.nextBtn=document.querySelector("#next");

    this.totalamount=amount;
    this.answeramount=0;
    this.questions=this.setquestion(questions)
    this.nextBtn.addEventListener("click" , this.nextqeustion)
    this.rendeerquestion()
  }
  setquestion(questions){
    return questions.map((question)=>new Question(question))
 
  }

  rendeerquestion(){
    this.questions[this.answeramount].render(); //question
    this.currentElement.innerHTML=this.answeramount;
    this.totalElement.innerHTML=this.totalamount;
      this.nextBtn.style.display="block";
      this.adition.style.display="block";
  }

  nextqeustion=()=>{
    const checkElement=this.questions[this.answeramount].answerElement.filter((el)=>el.firstChild.checked);
  
    if(checkElement.length==0){
        alert("check element")
    }
    else{
    this.questions[this.answeramount].answer(checkElement)
    this.answeramount++;
    this.answeramount < this.totalamount? this.rendeerquestion():this.endquizeApp();
    }
  }

  endquizeApp(){
    this.quizeElement.style.display="none";
    this.finalElement.style.display="block";

    
    const correct = this.countcorrectanswers();
    new Final(correct ,this.totalamount )

  }

  countcorrectanswers(){
    let count=0;
    this.questions.forEach((ele)=>{
      if(ele.iscorrect){
        count++;
      }
    });
    return count;
  }
  
}
export default quize;