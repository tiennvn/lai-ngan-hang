// Sample news data - can be replaced with API call later
const sampleNews = [
    {
        id: 1,
        title: 'Lãi suất hạ 0.5%',
        date: '2024-01-15',
        content: 'Ngân hàng Nhà nước hạ lãi suất cơ bản xuống 4.5%'
    },
    {
        id: 2,
        title: 'Chương trình ưu đãi mới',
        date: '2024-01-10',
        content: 'Các gói vay mua nhà với lãi suất ưu đãi từ 5.2% trong năm đầu'
    },
    {
        id: 3,
        title: 'Thay đổi quy định cấp tín dụng',
        date: '2024-01-05',
        content: 'Nới lỏng điều kiện cấp tín dụng cho khách hàng cá nhân'
    },
];

export const getNews = async () => {
    // Simulate API call delay
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(sampleNews);
        }, 300);
    });
};

export default { getNews };
