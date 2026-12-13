//our-domain/
//database mongodb
import { MongoClient } from "mongodb";
//--------------
//components
import MeetupList from "@/components/meetups/MeetupList";
//---------------
import Head from "next/head";

function HomePage(props) {
  return (
    <>
      <Head>
        <title>Meetups List</title>
        <meta
          name="description"
          content="Browse a huge list of highly active react meetups"
        />
      </Head>
      <MeetupList meetups={props.meetups} />
    </>
  );
}

export async function getStaticProps(context) {
  const client = await MongoClient.connect(process.env.MONGODB_URI);
  const db = client.db();
  const meetupsCollection = db.collection("meetups");
  const meetups = await meetupsCollection.find().toArray();

  client.close();

  //fetch data from api or database
  return {
    props: {
      meetups: meetups.map((meetup) => ({
        title: meetup.title,
        address: meetup.address,
        image: meetup.image,
        description: meetup.description,
        id: meetup._id.toString(),
      })),
      revalidate: 1,
    },
  };
}
// export async function getStaticProps() {
//   //fetch data from api or databases
//   return {
//     props: {
//       meetups: dummy_meetups,
//     },
//     revalidate: 1,
//   };
// }

export default HomePage;
