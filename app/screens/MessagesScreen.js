import { useState } from "react";
import { FlatList } from "react-native";

import Screen from "../components/Screen";
import ListItem from "../components/ListItem";
import ListItemSeparator from "../components/ListItemSeparator";
import ListItemDeleteAction from "../components/ListItemDeleteAction";
import Header from "../components/Header";
import colors from "../config/colors";

/** DOCU: Array of messages used as a sample data. */
const initialMessages = [
  {
    id: 1,
    title: "Kyle De Jesus",
    description: "Magkano yan yah?",
    image: require("../assets/cat.png"),
  },
  {
    id: 2,
    title: "Rod Alvin Cudiamat",
    description: "Free shipping idol?",
    image: require("../assets/dog.png"),
  },
  {
    id: 3,
    title: "Joseph Neil Gapuz",
    description: "Ewan qouh",
    image: require("../assets/joseph.jpg"),
  },
];

/**
 * DOCU: This function renders a list of messages using FlatList.
 * The FlatList supports pull-to-refresh behavior, and each message item
 * has swipe to delete functionality.
 */
export default function MessagesScreen() {
  const [messages, setMessages] = useState(initialMessages);
  const [refreshing, setRefreshing] = useState(false);

  /**
   * DOCU: Deletes a message from the list.
   * @param {Object} message The message object to be deleted.
   */
  const handleDelete = (message) => {
    // Creates a new array that excludes the message with the same id.
    const newMessages = messages.filter((m) => m.id !== message.id);
    setMessages(newMessages);
  };
  return (
    <Screen>
      <Header
        title="Messages"
        iconName="close"
        iconSize={50}
        iconColor={colors.dark}
      />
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
