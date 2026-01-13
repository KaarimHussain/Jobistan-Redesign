import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"

export function JobSort() {
    return (
        <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground hidden sm:inline-block">Sort by:</span>
            <Select defaultValue="newest">
                <SelectTrigger className="w-[140px] h-9">
                    <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="newest">Newest</SelectItem>
                    <SelectItem value="relevant">Most Relevant</SelectItem>
                    <SelectItem value="salary-high">Salary (High)</SelectItem>
                    <SelectItem value="salary-low">Salary (Low)</SelectItem>
                </SelectContent>
            </Select>
        </div>
    )
}
