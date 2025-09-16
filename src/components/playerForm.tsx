"use client";
import { Button, Flex, TextInput, Title } from "@mantine/core";
import { useForm } from "@mantine/form";
import { redirect, RedirectType } from "next/navigation";

export default function PlayerForm() {
  const form = useForm({
    mode: "uncontrolled",
    initialValues: {
      videoId: "",
      startTime: 0,
    },

    validate: {
      videoId: (value) =>
        value && value.length > 0 ? null : "Please enter a valid video id",
      startTime: (value) =>
        value < 0 ? "Please enter a valid startTime" : null,
    },
  });

  const onSubmit = (videoId: string, startTime: number) => {
    redirect(`/video/${videoId}?start=${startTime}`, RedirectType.push);
  };

  return (
    <Flex direction="column" gap="lg">
      <Title>Setup your Youtube Video</Title>
      <form
        onSubmit={form.onSubmit((values) =>
          onSubmit(values.videoId, values.startTime),
        )}
      >
        <Flex direction="column" gap="lg">
          <TextInput
            label="YouTube Video ID:"
            placeholder="e.g., JMlVxe88jUA"
            key={form.key("videoId")}
            {...form.getInputProps("videoId")}
          />
          <TextInput
            label="Start Time (in seconds):"
            placeholder="e.g., 120 (optional)"
            key={form.key("startTime")}
            {...form.getInputProps("startTime")}
          />
          <Button type="submit">Start Video</Button>
        </Flex>
      </form>
    </Flex>
  );
}
