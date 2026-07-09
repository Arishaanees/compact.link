import Navbar from "../components/Navbar";
import DeveloperSidebar from "../components/DeveloperSidebar";
import DeveloperFooter from "../components/DeveloperFooter";
import ApiEndpointCard from "../components/ApiEndpointCard";


export default function DeveloperApi() {
  return (
    <>
      <Navbar />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[260px_1fr]">


        {/* Sidebar */}
        <DeveloperSidebar />



        {/* Content */}
        <main className="p-6 lg:p-10">


          <h1 className="text-5xl font-bold text-[#102B6C]">
            Developer API
          </h1>


          <p className="mt-5 text-gray-500 max-w-3xl leading-8">
            Build integrations using the Compact.Link REST API.
          </p>





          {/* Introduction */}

          <section
            id="introduction"
            className="scroll-mt-28 mt-12"
          >

            <div className="rounded-xl border bg-white p-8">

              <h2 className="text-3xl font-semibold">
                Introduction
              </h2>


              <p className="mt-5 text-gray-600 leading-8">

                Welcome to the Compact.Link Developer Documentation.
                This API allows you to manage short links, QR codes,
                bio pages, campaigns, analytics and much more.

              </p>


            </div>

          </section>









          {/* Authentication */}

          <section
            id="authentication"
            className="scroll-mt-28 mt-16"
          >


            <h2 className="text-3xl font-semibold mb-6">
              Authentication
            </h2>



            <ApiEndpointCard


              method="GET"


              endpoint="/api/account"


              description="Every request must include your API Key as a Bearer Token."


              codes={{

                curl:
`curl --request GET \
https://compact.link/api/account \
--header "Authorization: Bearer YOUR_API_KEY"`,

                php:
`$curl = curl_init();

curl_setopt(
$curl,
CURLOPT_URL,
"https://compact.link/api/account"
);`,

                node:
`axios.get(
"https://compact.link/api/account",
{
headers:{
Authorization:"Bearer API_KEY"
}
}
);`,

                python:
`requests.get(
"https://compact.link/api/account"
)`,

                csharp:
`client.GetAsync(
"https://compact.link/api/account"
);`

              }}


            />


          </section>









          {/* Account */}

          <section
            id="account"
            className="scroll-mt-28 mt-16"
          >

            <h2 className="text-3xl font-semibold mb-6">
              Account
            </h2>



            <ApiEndpointCard

              method="GET"

              endpoint="/api/account"

              description="Retrieve your account information."

              codes={{

                curl:
`curl https://compact.link/api/account`,

                php:
`file_get_contents(
"https://compact.link/api/account"
);`,

                node:
`axios.get(
"https://compact.link/api/account"
);`,

                python:
`requests.get(
"https://compact.link/api/account"
)`,

                csharp:
`client.GetAsync(
"https://compact.link/api/account"
);`

              }}


            />


          </section>









          {/* Links */}


          <section
            id="links"
            className="scroll-mt-28 mt-16"
          >


            <h2 className="text-3xl font-semibold mb-6">
              Links
            </h2>




            <ApiEndpointCard


              method="POST"


              endpoint="/api/url/add"


              description="Create, update and delete shortened URLs."



              codes={{


                curl:
`curl --request POST \
https://compact.link/api/url/add \
--data "url=https://google.com"`,



                php:
`$data=[
"url"=>"https://google.com"
];`,



                node:
`axios.post(
"/api/url/add",
{
url:"https://google.com"
}
);`,



                python:
`requests.post(
"/api/url/add",
json={
"url":"https://google.com"
}
);`,



                csharp:
`client.PostAsync(
"/api/url/add",
content
);`


              }}




              parameters={[

                {
                  name:"url",
                  type:"string",
                  required:true,
                  description:"URL that you want to shorten."
                },

                {
                  name:"custom",
                  type:"string",
                  required:false,
                  description:"Custom alias for short link."
                },

                {
                  name:"expiry",
                  type:"date",
                  required:false,
                  description:"Link expiration date."
                }

              ]}




              response=
`{
 "success": true,
 "short_url": "https://compact.link/abc123",
 "clicks":0
}`



            />


          </section>









          {/* QR Codes */}


          <section
            id="qrcodes"
            className="scroll-mt-28 mt-16"
          >


            <h2 className="text-3xl font-semibold mb-6">
              QR Codes
            </h2>




            <ApiEndpointCard


              method="POST"


              endpoint="/api/qr/add"


              description="Generate dynamic and static QR Codes."



              codes={{


                curl:
`curl --request POST \
https://compact.link/api/qr/add`,


                php:
`curl_exec($qrRequest);`,


                node:
`axios.post(
"/api/qr/add"
);`,


                python:
`requests.post(
"/api/qr/add"
);`,


                csharp:
`client.PostAsync(
"/api/qr/add",
content
);`

              }}




              parameters={[

                {
                  name:"url",
                  type:"string",
                  required:true,
                  description:"URL for QR generation."
                },

                {
                  name:"size",
                  type:"number",
                  required:false,
                  description:"QR Code size."
                }

              ]}




              response=
`{
 "success": true,
 "qr_url": "https://compact.link/qr/image.png"
}`



            />


          </section>









          {/* Other Sections */}


          {[
            ["biopages","Bio Pages"],
            ["campaigns","Campaigns"],
            ["channels","Channels"],
            ["pixels","Pixels"],
            ["domains","Domains"],
            ["analytics","Analytics"]

          ].map(([id,title])=>(


            <section
              key={id}
              id={id}
              className="scroll-mt-28 mt-16"
            >

              <div className="rounded-xl border bg-white p-8">


                <h2 className="text-3xl font-semibold mb-4">
                  {title}
                </h2>


                <p className="text-gray-600 leading-8">

                  Manage {title} using Compact.Link API.

                </p>


              </div>


            </section>


          ))}





        </main>


      </div>



      <DeveloperFooter />

    </>
  );
}