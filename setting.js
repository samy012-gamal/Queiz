
import quize from "./quize.js"; 
class settings{
  constructor(){
    this.settingDom=document.querySelector(".setting");
    this.quizeDom=document.querySelector(".Quize");
    this.categoryDom=document.querySelector("#category");
    this.QuestionDom=document.querySelector("#Question");
    this.startbtn=document.querySelector("#startbtn");
    this.diffuicalty=[
      document.querySelector("#easy"),
      document.querySelector("#medium"),
      document.querySelector("#hard"),
    ];
    this.quize={};
    this.startbtn.addEventListener("click" ,this.startquizeapp);
  }
  startquizeapp=async()=>{
try{
  const amount=this.getamount();
  const categoryID=this.categoryDom.value
  const difficuilt=this.getdiffuicalty();

  const url=`https://opentdb.com/api.php?amount=${amount}&category=${categoryID}&difficulty=${difficuilt}`
let { results } = await this.fetchdata(url)
console.log(results)
this.quize= new quize(this.quizeDom,amount,results)
this.toggleelenents();
  // fetch(url)
  // .then((response)=>response.json())
  // .then((data)=>{
  //   result=data.result
  // });
}
catch(error){
  alert(error)
}
  
  };
  toggleelenents=()=>{
    this.quizeDom.style.display="block";
    this.settingDom.style.display="none";
  }

  getdiffuicalty=()=>{
    const diffuicalty=this.diffuicalty.filter((el)=> el.checked);
    if(diffuicalty.length===1){
      return diffuicalty[0].id
    }
    else{
      alert("select level qustion")
    }
  }
  fetchdata= async(url)=>{
    const response=await fetch(url);
    const result=await response.json()
    return result;
  }



  getamount=()=>{
    const amount=this.QuestionDom.value;
    if(amount > 0 && amount < 20){
      return amount
    }
    else{
      alert("please enter qustion")
    }
  }
}

export default settings