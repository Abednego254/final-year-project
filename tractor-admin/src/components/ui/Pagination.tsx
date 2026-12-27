export type PaginationProps = {
    page: number;
    totalPages: number;
    onPageChange: (page: number) => void;
};

const button = 'px-4 py-2 border border-gray-200 rounded-lg text-sm font-bold text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors';

/** Renders nothing when there is only one page. */
const Pagination = ({ page, totalPages, onPageChange }: PaginationProps) => {
    if (totalPages <= 1) return null;

    return (
        <div className="px-6 py-4 border-t border-gray-100 bg-gray-50 flex items-center justify-between">
            <span className="text-sm text-gray-500 font-medium">
                Showing page <span className="font-bold text-gray-900">{page}</span> of <span className="font-bold text-gray-900">{totalPages}</span>
            </span>
            <div className="flex gap-2">
                <button type="button" onClick={() => onPageChange(page - 1)} disabled={page === 1} className={button}>
                    Previous
                </button>
                <button type="button" onClick={() => onPageChange(page + 1)} disabled={page === totalPages} className={button}>
                    Next
                </button>
            </div>
        </div>
    );
};

export default Pagination;
