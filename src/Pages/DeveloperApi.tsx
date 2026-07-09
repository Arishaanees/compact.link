import Navbar from "../components/Navbar";
import DeveloperSidebar from "../components/DeveloperSidebar";
import DeveloperFooter from "../components/DeveloperFooter";
import ApiEndpointCard from "../components/ApiEndpointCard";


const DeveloperApi = () => {
  return (
    <>
      <Navbar />


      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[260px_1fr]">


        <DeveloperSidebar />



        <main className="p-6 lg:p-10">


          <h1 className="text-5xl font-bold text-[#102B6C]">
            Developer API
          </h1>


          <p className="mt-5 text-gray-500 text-lg">
            Build integrations using the Compact.Link REST API.
          </p>




          {/* Introduction */}

          <section
            id="introduction"
            className="scroll-mt-28 mt-12"
          >

            <div className="rounded-xl border bg-white p-8">

              <h2 className="text-3xl font-bold">
                Introduction
              </h2>


              <p className="mt-5 text-gray-600 leading-8">
                Welcome to the Compact.Link Developer API documentation.
                You can manage links, QR codes, bio pages and analytics
                using our REST API.
              </p>

            </div>

          </section>







          {/* Authentication */}

          <section
            id="authentication"
            className="scroll-mt-28 mt-16"
          >

            <h2 className="text-3xl font-bold mb-6">
              Authentication
            </h2>


            <ApiEndpointCard

              method="GET"

              endpoint="/api/account"

              description="Retrieve your account information using API key."

              codes={{

                curl:`curl --request GET \
https://compact.link/api/account \
--header "Authorization: Bearer YOUR_API_KEY"`,

                php:`<?php

$curl = curl_init();

curl_setopt($curl, CURLOPT_URL,
"https://compact.link/api/account");

?>`,

                node:`const axios = require("axios");

axios.get(
"https://compact.link/api/account"
);`,

                python:`import requests

requests.get(
"https://compact.link/api/account"
)`,

                csharp:`using System;

HttpClient client = new HttpClient();

client.GetAsync(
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

            <h2 className="text-3xl font-bold mb-6">
              Account
            </h2>


            <ApiEndpointCard

              method="GET"

              endpoint="/api/account"

              description="Get account details."

              codes={{

                curl:`curl --request GET \
https://compact.link/api/account`,

                php:`$response = file_get_contents(
"https://compact.link/api/account"
);`,

                node:`axios.get(
"https://compact.link/api/account"
);`,

                python:`requests.get(
"https://compact.link/api/account"
)`,

                csharp:`client.GetAsync(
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

            <h2 className="text-3xl font-bold mb-6">
              Links
            </h2>



            <ApiEndpointCard

              method="POST"

              endpoint="/api/url/add"

              description="Create a new shortened URL."

              codes={{

                curl:`curl --request POST \
https://compact.link/api/url/add \
--data "url=https://google.com"`,

                php:`$data = [
"url"=>"https://google.com"
];`,

                node:`axios.post(
"/api/url/add",
{
url:"https://google.com"
}
);`,

                python:`requests.post(
"/api/url/add",
data={
"url":"https://google.com"
}
)`,

                csharp:`client.PostAsync(
"/api/url/add",
content
);`

              }}

            />


          </section>









          {/* QR Codes */}

          <section
            id="qrcodes"
            className="scroll-mt-28 mt-16"
          >

            <h2 className="text-3xl font-bold mb-6">
              QR Codes
            </h2>



            <ApiEndpointCard

              method="POST"

              endpoint="/api/qr/add"

              description="Generate QR Codes."

              codes={{

                curl:`curl --request POST \
https://compact.link/api/qr/add`,

                php:`curl_exec($curl);`,

                node:`axios.post(
"/api/qr/add"
);`,

                python:`requests.post(
"/api/qr/add"
)`,

                csharp:`client.PostAsync(
"/api/qr/add"
);`

              }}

            />


          </section>








          {/* Other Sections */}

          {[
            ["biopages","Bio Pages"],
            ["campaigns","Campaigns"],
            ["channels","Channels"],
            ["analytics","Analytics"]

          ].map(([id,title])=>(

            <section
              key={id}
              id={id}
              className="scroll-mt-28 mt-16 mb-10"
            >

              <h2 className="text-3xl font-bold mb-6">
                {title}
              </h2>


              <div className="rounded-xl border bg-white p-8">

                Manage {title} using Compact.Link API.

              </div>


            </section>

          ))}




        </main>

      </div>



      <DeveloperFooter />


    </>
  );
};


export default DeveloperApi;