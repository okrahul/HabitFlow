"use client";

import { useState } from "react";
import Image from "next/image";
import { Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

type ViewMode = "tiles" | "cards";

const BOOKS = [
  {
    id: 1,
    title: "Atomic Habits",
    rating: 4.8,
    progress: 65,
    thumbnail:
      "https://books.google.com/books/content?id=U9XzDwAAQBAJ&printsec=frontcover&img=1&zoom=1",
  },
  {
    id: 2,
    title: "Deep Work",
    rating: 4.5,
    progress: 30,
    thumbnail:
      "https://books.google.com/books/content?id=H7QyDwAAQBAJ&printsec=frontcover&img=1&zoom=1",
  },
];

export default function BooksPage() {
  const [view, setView] = useState<ViewMode>("tiles");

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Top Bar */}
      <div className="mb-8 flex items-center justify-between">
        {/* Search */}
        <div className="relative w-full max-w-md mx-auto">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search books..."
            className="pl-9"
          />
        </div>

        {/* View Toggle */}
        <ToggleGroup
          type="single"
          value={view}
          onValueChange={(v) => v && setView(v as ViewMode)}
          className="ml-4"
        >
          <ToggleGroupItem value="tiles">Tiles</ToggleGroupItem>
          <ToggleGroupItem value="cards">Cards</ToggleGroupItem>
        </ToggleGroup>
      </div>

      {/* Books List */}
      <div className="space-y-4">
        {BOOKS.map((book) => (
          <BookTile key={book.id} book={book} />
        ))}
      </div>
    </div>
  );
}

/* ---------------- Book Tile ---------------- */

function BookTile({ book }: { book: any }) {
  return (
    <Card
      className="cursor-pointer hover:shadow-md transition"
      onClick={() => console.log("Open book:", book.title)}
    >
      <CardContent className="flex gap-4 p-4">
        {/* Thumbnail */}
        <div className="relative h-28 w-20 shrink-0 overflow-hidden rounded">
          <Image
            src={book.thumbnail}
            alt={book.title}
            fill
            className="object-cover"
          />
        </div>

        {/* Info */}
        <div className="flex flex-1 flex-col justify-between">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">
              {book.title}
            </h2>
            <p className="text-sm text-gray-500">
              ⭐ {book.rating}
            </p>
          </div>

          {/* Progress */}
          <div>
            <div className="mb-1 flex justify-between text-xs text-gray-500">
              <span>Progress</span>
              <span>{book.progress}%</span>
            </div>
            <Progress value={book.progress} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
