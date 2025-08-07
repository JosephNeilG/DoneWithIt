import {
  Button,
  FlatList,
  Modal,
  Pressable,
  StyleSheet,
  View,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useState } from "react";

import defaultStyles from "../config/styles";
import Text from "./Text";
import Screen from "./Screen";
import PickerItem from "./PickerItem";

/**
 * DOCU: This function renders a customizable dropdown picker that opens a modal list of selectable items.
 * Supports custom icons, multi-column layout, and custom item render components.
 * @param {string} icon Optional icon displayed in each picker item.
 * @param {Array} items Array of items to display in the modal list.
 * @param {number} numberOfColumns Number of columns in the FlatList. Defaults to 1.
 * @param {function} onSelectItem Callback when an item is selected.
 * @param {JSX.Element} PickerItemComponent custom component to render each item. Defaults to PickerItem component.
 * @param {Object} selectedItem The currently selected item.
 * @param {string} placeholder Text shown when no item is selected.
 * @param {string | number} width Width of the picker container. Defaults to 100%.
 * @returns {JSX.Element} A picker component with modal item selection.
 */
export default function AppPicker({
  icon,
  items,
  numberOfColumns = 1,
  onSelectItem,
  PickerItemComponent = PickerItem, // Allows consumers to customize how it's rendered.
  selectedItem,
  placeholder,
  width = "100%",
}) {
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <>
      {/* Toggle modal visibility on picker press */}
      <Pressable onPress={() => setModalVisible(true)}>
        <View style={[styles.container, { width: width }]}>
          {/* If icon is provided, show inside picker box */}
          {icon && (
            <MaterialCommunityIcons
              name={icon}
              size={20}
              color={defaultStyles.colors.medium}
              style={styles.icon}
            />
          )}
          {/* If user selects an item, display its label; otherwise show placeholder */}
          {selectedItem ? (
            <Text style={styles.selectedItemText}>{selectedItem.label}</Text>
          ) : (
            <Text style={styles.placeholder}>{placeholder}</Text>
          )}
          <MaterialCommunityIcons
            name="chevron-down"
            size={20}
            color={defaultStyles.colors.medium}
          />
        </View>
      </Pressable>
      {/* Render modal with FlatList of options */}
      <Modal visible={modalVisible} animationType="slide">
        <Screen>
          <Button title="Close" onPress={() => setModalVisible(false)} />
          <FlatList
            data={items}
            keyExtractor={(item) => item.value.toString()}
            numColumns={numberOfColumns}
            renderItem={({ item }) => (
              // Render each item using the passed custom PickerItemComponent
              <PickerItemComponent
                item={item}
                label={item.label}
                onPress={() => {
                  setModalVisible(false);
                  onSelectItem(item);
                }}
              />
            )}
          />
        </Screen>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: defaultStyles.colors.light,
    borderRadius: 25,
    flexDirection: "row",
    padding: 15,
    marginVertical: 10,
    alignItems: "center",
  },
  icon: {
    marginRight: 10,
  },
  placeholder: {
    flex: 1,
    color: defaultStyles.colors.medium,
  },
  selectedItemText: {
    flex: 1,
  },
});
