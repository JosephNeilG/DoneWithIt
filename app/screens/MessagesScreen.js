import React, { useState } from "react";
import { FlatList } from "react-native";

import Screen from "../components/Screen";
import ListItem from "../components/ListItem";
import ListItemSeparator from "../components/ListItemSeparator";
import ListItemDeleteAction from "../components/ListItemDeleteAction";

const initialMessages = [
  {
    id: 1,
    title: "Kyle De Jesus",
    description: "Magkano yan yah?",
    image: require("../assets/joseph.jpg"),
  },
  {
    id: 2,
    title: "Rod Alvin Cudiamat",
    description: "Free shipping idol?",
    image: require("../assets/joseph.jpg"),
  },
  {
    id: 3,
    title: "Kahit Sino",
    description: "Ewan qouh",
    image: require("../assets/joseph.jpg"),
  },
];

function MessagesScreen(props) {
  const [messages, setMessages] = useState(initialMessages);
  const [refreshing, setRefreshing] = useState(false);

  const handleDelete = (message) => {
    // Delete the message from messages array
    const newMessages = messages.filter((m) => m.id !== message.id);
    setMessages(newMessages);
  };
  return (
    <Screen>
      <FlatList
        data={messages}
        keyExtractor={(message) => message.id.toString()}
        renderItem={({ item }) => (
          <ListItem
            title={item.title}
            subTitle={item.description}
            image={item.image}
            onPress={() => console.log("Message selected", item)}
            renderRightActions={() => (
              <ListItemDeleteAction onPress={() => handleDelete(item)} />
            )}
          />
        )}
        ItemSeparatorComponent={ListItemSeparator}
        refreshing={refreshing}
        onRefresh={() => {
          setMessages([
            {
              id: 2,
              title: "T2",
              description: "D2",
              image: require("../assets/joseph.jpg"),
            },
          ]);
        }}
      />
    </Screen>
  );
}

// const styles = StyleSheet.create({});

export default MessagesScreen;
