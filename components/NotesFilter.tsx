import { CATEGORIES, COMPLETION_FILTER } from "@/constants";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/ui/select";

interface INotesFilterProps {
  categoryFilter: string;
  setCategoryFilter: (value: string) => void;
  completeFilter: string;
  setCompleteFilter: (value: string) => void;
}

const NotesFilter = ({
  categoryFilter,
  setCategoryFilter,
  completeFilter,
  setCompleteFilter,
}: INotesFilterProps) => {
  return (
    <div className="mt-4 flex gap-4 px">
      <Select
        value={categoryFilter}
        onValueChange={(value) => setCategoryFilter(value)}
      >
        <SelectTrigger className="cursor-pointer bg-alabaster">
          <SelectValue></SelectValue>
        </SelectTrigger>
        <SelectContent position="popper">
          <SelectItem value="all" className="cursor-pointer">
            All Categories
          </SelectItem>
          {CATEGORIES.map((category) => (
            <SelectItem
              key={category.value}
              value={category.value}
              className="cursor-pointer"
            >
              <span className="flex items-center gap-2">
                <span
                  className={`h-2 w-2 rounded-full ${category.color}`}
                ></span>
                {category.label}
              </span>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Select
        value={completeFilter}
        onValueChange={(value) => setCompleteFilter(value)}
      >
        <SelectTrigger className="cursor-pointer bg-alabaster">
          <SelectValue></SelectValue>
        </SelectTrigger>
        <SelectContent position="popper">
          {COMPLETION_FILTER.map((completion) => (
            <SelectItem
              key={completion.value}
              value={completion.value}
              className="cursor-pointer"
            >
              {completion.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};

export default NotesFilter;
