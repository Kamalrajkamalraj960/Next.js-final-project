"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, Filter, X } from "lucide-react";
import { useState } from "react";

interface FiltersProps {
  onSearch: (value: string) => void;
  onFilterCategory: (value: string) => void;
}

const CATEGORIES = [
  "Housing",
  "Transportation",
  "Food",
  "Utilities",
  "Insurance",
  "Medical",
  "Savings",
  "Personal",
  "Entertainment",
  "Other",
];

export function Filters({ onSearch, onFilterCategory }: FiltersProps) {
  const [searchValue, setSearchValue] = useState("");
  const [category, setCategory] = useState("all");

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setSearchValue(val);
    onSearch(val);
  };

  const handleCategoryChange = (val: string | null) => {
    const safeVal = val || "all";
    setCategory(safeVal);
    onFilterCategory(safeVal);
  };

  const clearFilters = () => {
    setSearchValue("");
    setCategory("all");
    onSearch("");
    onFilterCategory("all");
  };

  return (
    <div className="flex flex-col sm:flex-row gap-4 mb-6">
      <div className="relative flex-1">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search expenses..."
          className="pl-9 bg-background/50 backdrop-blur-sm"
          value={searchValue}
          onChange={handleSearchChange}
        />
      </div>
      <div className="flex gap-2 w-full sm:w-auto">
        <Select value={category} onValueChange={handleCategoryChange}>
          <SelectTrigger className="w-[180px] bg-background/50 backdrop-blur-sm">
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4" />
              <SelectValue placeholder="Category" />
            </div>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {CATEGORIES.map((cat) => (
              <SelectItem key={cat} value={cat}>
                {cat}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {(searchValue || category !== "all") && (
          <Button variant="ghost" size="icon" onClick={clearFilters} title="Clear filters">
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>
    </div>
  );
}
