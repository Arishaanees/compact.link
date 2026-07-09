import CodeTabs from "./CodeTabs";
import ParameterTable from "./ParameterTable";
import ResponseBox from "./ResponseBox";


interface Parameter {

  name:string;

  type:string;

  required:boolean;

  description:string;

}



interface Props {

  method:
    | "GET"
    | "POST"
    | "PUT"
    | "DELETE";

  endpoint:string;

  description:string;


  codes:{
    curl:string;
    php:string;
    node:string;
    python:string;
    csharp:string;
  };


  parameters?: Parameter[];


  response?: string;

}




export default function ApiEndpointCard({

  method,

  endpoint,

  description,

  codes,

  parameters,

  response,

}:Props){



const badgeColor={

GET:"bg-green-500",

POST:"bg-blue-500",

PUT:"bg-orange-500",

DELETE:"bg-red-500",

};




return (

<div className="rounded-xl border bg-white p-8 mt-8">


{/* Top Section */}

<div className="grid lg:grid-cols-2 gap-8">



{/* Left */}

<div>


<div className="flex items-center gap-3">


<span

className={`
text-white
px-3
py-1
rounded-md
text-sm
font-semibold
${badgeColor[method]}
`}

>

{method}

</span>



<code className="bg-gray-100 px-3 py-1 rounded text-sm">

{endpoint}

</code>



</div>




<p className="mt-6 text-gray-600 leading-8">

{description}

</p>


</div>





{/* Code */}

<div>


<CodeTabs

curl={codes.curl}

php={codes.php}

node={codes.node}

python={codes.python}

csharp={codes.csharp}

/>


</div>



</div>






{/* Parameters */}

{

parameters && (

<div className="mt-10">


<h3 className="text-xl font-bold mb-4">

Parameters

</h3>


<ParameterTable

parameters={parameters}

/>


</div>

)

}







{/* Response */}

{

response && (

<ResponseBox

data={response}

/>

)

}



</div>


)

}