"use client";

import { useState } from "react";
import AppHeader from "@/components/AppHeader";
import BottomNav from "@/components/BottomNav";
import LoadingOverlay from "@/components/LoadingOverlay";
import HomeTab from "@/components/tabs/HomeTab";
import PlannerTab from "@/components/tabs/PlannerTab";
import ShoppingTab from "@/components/tabs/ShoppingTab";
import { TabId, Preferences, ShoppingItem } from "@/lib/types";
import { DEFAULT_PREFERENCES } from "@/lib/constants";

export default function AppPage() {
  const [activeTab, setActiveTab] = useState<TabId>("home");
  const [isLoading, setIsLoading] = useState(false);
  const [preferences, setPreferences] =
    useState<Preferences>(DEFAULT_PREFERENCES);
  const [shoppingList, setShoppingList] = useState<ShoppingItem[]>([]);

  return (
    <div className="min-h-screen bg-zinc-50 font-sans selection:bg-emerald-100">
      {isLoading && (
        <LoadingOverlay
          message={
            activeTab === "home"
              ? "Chef sedang meracik menu..."
              : "Menyusun jadwal makan..."
          }
        />
      )}

      {/* Sticky header — full width on desktop, narrow on mobile */}
      <AppHeader
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        shoppingCount={shoppingList.length}
      />

      {/* Content area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pb-32 lg:pb-12 pt-6">
        {activeTab === "home" && (
          <HomeTab
            preferences={preferences}
            setPreferences={setPreferences}
            shoppingList={shoppingList}
            setShoppingList={setShoppingList}
            setIsLoading={setIsLoading}
          />
        )}

        {activeTab === "planner" && (
          <PlannerTab
            preferences={preferences}
            setPreferences={setPreferences}
            shoppingList={shoppingList}
            setShoppingList={setShoppingList}
            setIsLoading={setIsLoading}
            isLoading={isLoading}
            setActiveTab={setActiveTab}
          />
        )}

        {activeTab === "shopping" && (
          <ShoppingTab
            shoppingList={shoppingList}
            setShoppingList={setShoppingList}
          />
        )}
      </main>

      {/* Bottom nav — mobile only */}
      <BottomNav
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        shoppingCount={shoppingList.length}
        onResetHome={() => {}}
        onResetPlanner={() => {}}
      />
    </div>
  );
}
