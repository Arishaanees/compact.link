interface Parameter {
  name: string;
  type: string;
  required: boolean;
  description: string;
}


interface Props {
  parameters: Parameter[];
}


export default function ParameterTable({
  parameters,
}: Props) {


  return (

    <div className="mt-8 overflow-hidden rounded-xl border bg-white">


      <table className="w-full text-left">


        <thead className="bg-gray-50 border-b">

          <tr>

            <th className="px-6 py-4 text-sm font-semibold">
              Parameter
            </th>


            <th className="px-6 py-4 text-sm font-semibold">
              Type
            </th>


            <th className="px-6 py-4 text-sm font-semibold">
              Required
            </th>


            <th className="px-6 py-4 text-sm font-semibold">
              Description
            </th>


          </tr>


        </thead>




        <tbody>


          {parameters.map((item)=>(

            <tr 
              key={item.name}
              className="border-b last:border-none"
            >

              <td className="px-6 py-4 font-medium">
                {item.name}
              </td>


              <td className="px-6 py-4 text-gray-600">
                {item.type}
              </td>


              <td className="px-6 py-4">

                {
                  item.required ?

                  <span className="rounded bg-red-100 px-3 py-1 text-xs text-red-600">
                    Required
                  </span>

                  :

                  <span className="rounded bg-gray-100 px-3 py-1 text-xs text-gray-500">
                    Optional
                  </span>
                }

              </td>



              <td className="px-6 py-4 text-gray-600">
                {item.description}
              </td>


            </tr>


          ))}


        </tbody>


      </table>


    </div>

  );

}