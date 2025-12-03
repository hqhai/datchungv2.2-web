import { createI18n } from 'vue-i18n'

const messages = {
    en: {
        menu: {
            dashboard: 'Dashboard',
            friends: 'Friends',
            products: 'Products',
            carts: 'Carts',
            logout: 'Logout'
        },
        common: {
            welcome: 'Welcome',
            add: 'Add',
            edit: 'Edit',
            delete: 'Delete',
            cancel: 'Cancel',
            save: 'Save',
            create: 'Create',
            search: 'Search...'
        },
        cart: {
            title: 'Shopping Carts',
            new_cart: 'New Cart',
            your_carts: 'Your Carts',
            empty: 'Your cart is empty. Start adding products!',
            total: 'Total',
            checkout: 'Checkout',
            paid_by: 'Paid by',
            select_buyer: 'Select Buyer...',
            unassigned: 'Unassigned'
        },
        product: {
            title: 'Product Catalog',
            add_product: 'Add Product',
            name: 'Product Name',
            price: 'Price',
            image: 'Image',
            action: 'Action',
            edit_product: 'Edit Product',
            product_image: 'Product Image',
            preview: 'Preview'
        },
        modal: {
            select_cart: 'Select Cart',
            choose_cart: 'Choose a cart to add this product to:',
            items: 'items',
            add_to_cart: 'Add to Cart'
        },
        dashboard: {
            title: 'Financial Dashboard',
            balance_overview: 'Balance Overview',
            debt_details: 'Debt Details',
            transaction_history: 'Transaction History',
            user: 'User',
            balance: 'Balance',
            status: 'Status',
            date: 'Date',
            description: 'Description',
            amount: 'Amount',
            debtor: 'Debtor',
            creditor: 'Creditor',
            receives: 'Receives',
            pays: 'Pays',
            settled: 'Settled',
            no_data: 'No debts recorded yet.'
        },
        friends: {
            title: 'Friends',
            add_friend: 'Add Friend',
            friend_name: "Friend's Name",
            enter_name: 'Enter name'
        }
    },
    vi: {
        menu: {
            dashboard: 'Tổng quan',
            friends: 'Bạn bè',
            products: 'Sản phẩm',
            carts: 'Giỏ hàng',
            logout: 'Đăng xuất'
        },
        common: {
            welcome: 'Xin chào',
            add: 'Thêm',
            edit: 'Sửa',
            delete: 'Xóa',
            cancel: 'Hủy',
            save: 'Lưu',
            create: 'Tạo',
            search: 'Tìm kiếm...'
        },
        cart: {
            title: 'Quản lý Giỏ hàng',
            new_cart: 'Giỏ hàng mới',
            your_carts: 'Giỏ hàng của bạn',
            empty: 'Giỏ hàng trống. Hãy thêm sản phẩm!',
            total: 'Tổng cộng',
            checkout: 'Thanh toán',
            paid_by: 'Người trả',
            select_buyer: 'Chọn người mua...',
            unassigned: 'Chưa gán'
        },
        product: {
            title: 'Danh mục Sản phẩm',
            add_product: 'Thêm sản phẩm',
            name: 'Tên sản phẩm',
            price: 'Giá',
            image: 'Ảnh',
            action: 'Thao tác',
            edit_product: 'Sửa sản phẩm',
            product_image: 'Ảnh sản phẩm',
            preview: 'Xem trước'
        },
        modal: {
            select_cart: 'Chọn Giỏ hàng',
            choose_cart: 'Chọn giỏ hàng để thêm sản phẩm:',
            items: 'món',
            add_to_cart: 'Thêm vào Giỏ'
        },
        dashboard: {
            title: 'Bảng tin Tài chính',
            balance_overview: 'Tổng quan Số dư',
            debt_details: 'Chi tiết Công nợ',
            transaction_history: 'Lịch sử Giao dịch',
            user: 'Người dùng',
            balance: 'Số dư',
            status: 'Trạng thái',
            date: 'Ngày',
            description: 'Mô tả',
            amount: 'Số tiền',
            debtor: 'Người nợ',
            creditor: 'Chủ nợ',
            receives: 'Nhận',
            pays: 'Trả',
            settled: 'Đã xong',
            no_data: 'Chưa có ghi nhận công nợ.'
        },
        friends: {
            title: 'Bạn bè',
            add_friend: 'Thêm bạn',
            friend_name: 'Tên bạn bè',
            enter_name: 'Nhập tên'
        }
    }
}

const i18n = createI18n({
    legacy: false,
    locale: 'vi', // default locale
    fallbackLocale: 'en',
    messages
})

export default i18n
