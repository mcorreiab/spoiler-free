import { Center } from "@mantine/core";
import PlayerForm from "@/src/components/playerForm";

export default function Home() {
  return (
    <Center h="100vh">
      <main>
        <PlayerForm />
      </main>
    </Center>
  );
}
