interface Props {
  data:string;
}


export default function ResponseBox({
 data
}:Props){

return (

<div className="mt-8 rounded-xl bg-[#111827] p-6 text-gray-200">


<h3 className="mb-4 text-sm font-semibold text-white">
Response
</h3>


<pre className="overflow-x-auto text-sm leading-7">

{data}

</pre>


</div>

)

}