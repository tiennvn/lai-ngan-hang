import { useState, useMemo, useEffect } from 'react';
import InputForm from './InputForm';
import SummaryCard from './SummaryCard';
import LoanScheduleTable from './LoanScheduleTable';
import { calculateLoanSchedule, calculateSummary } from '../utils/loanCalculator';
import { getNews } from '../services/newsService';
import './LoanCalculator.css';

const LoanCalculator = () => {
  // Loan parameters state
  const [loanAmount, setLoanAmount] = useState(2000000000);
  const [termYears, setTermYears] = useState(20);
  const [gracePeriodYears, setGracePeriodYears] = useState(0);
  const [floatingRate, setFloatingRate] = useState(10.0);
  const [monthlyIncome, setMonthlyIncome] = useState(40000000);

  // Promotional rates - can be customized
  const [promotionalRates, setPromotionalRates] = useState([
    { id: 1, fromYear: 1, toYear: 1, rate: 5.2 }
    // { id: 2, fromYear: 2, toYear: 3, rate: 6.7 }
  ]);

  // Early repayment penalty rates
  const [penaltyRates, setPenaltyRates] = useState([
    { id: 1, beforeYear: 3, penaltyRate: 2 }
    // { id: 2, beforeYear: 5, penaltyRate: 1 }
  ]);

  // news from service (read-only)
  const [newsItems, setNewsItems] = useState([]);
  const [newsLoading, setNewsLoading] = useState(false);

  useEffect(() => {
    setNewsLoading(true);
    getNews()
      .then(data => setNewsItems(data))
      .catch(e => console.error('Failed to load news:', e))
      .finally(() => setNewsLoading(false));
  }, []);

  // Calculate loan schedule whenever inputs change
  const schedule = useMemo(() => {
    return calculateLoanSchedule({
      loanAmount,
      termMonths: termYears * 12,
      promotionalRates,
      floatingRate,
      monthlyIncome,
      penaltyRates,
      gracePeriodYears
    });
  }, [loanAmount, termYears, promotionalRates, floatingRate, monthlyIncome, penaltyRates, gracePeriodYears]);

  // Calculate summary statistics
  const summary = useMemo(() => {
    return calculateSummary(schedule, promotionalRates, floatingRate);
  }, [schedule, promotionalRates, floatingRate]);

  // Loan info for export
  const loanInfo = useMemo(() => ({
    loanAmount,
    termMonths: termYears * 12,
    gracePeriodYears,
    floatingRate,
    monthlyIncome,
    totalPrincipal: summary.totalPrincipal,
    totalInterest: summary.totalInterest,
    totalPayment: summary.totalPayment,
    avgMonthlyPayment: summary.avgMonthlyPayment,
  }), [loanAmount, termYears, gracePeriodYears, floatingRate, monthlyIncome, summary]);

  return (
    <div className="loan-calculator">
      <header className="calculator-header">
        <h1>Tính toán Lãi suất Vay Ngân hàng</h1>
        <p>Công cụ tính toán chi tiết khoản vay mua bất động sản</p>
      </header>

      {/* Rates & News section placed above the main layout */}
      <div className="rates-news-global" style={{marginBottom:16, display:'flex', gap:12, alignItems:'flex-start'}}>
        {/* <div className="rates-summary" style={{minWidth:280, padding:12, border:'1px solid #e6e9ef', borderRadius:8, background:'#fff'}}>
          <h3 style={{margin:0, marginBottom:8}}>Thông tin lãi suất hiện tại</h3>
          <div style={{color:'#333', marginBottom:6}}>Lãi suất thả nổi: <strong>{floatingRate}% /năm</strong></div>
          <div style={{color:'#333'}}>Lãi suất ưu đãi:</div>
          <div style={{marginTop:6, display:'flex', flexDirection:'column', gap:6}}>
            {promotionalRates && promotionalRates.length > 0
              ? promotionalRates.map(r => (
                <div key={r.id} style={{padding:6, background:'#fbfdff', borderRadius:6, fontSize:13}}>
                  {r.fromYear}-{r.toYear} năm: {r.rate}%
                </div>
              ))
              : <div style={{color:'#888', fontSize:13}}>Chưa có mức ưu đãi</div>
            }
          </div>
        </div> */}

        <div className="global-news" style={{flex:1, padding:12, border:'1px solid #e6e9ef', borderRadius:8, background:'#fff'}}>
          <h3 style={{margin:0, marginBottom:8}}>Tin tức cập nhật</h3>
          <div style={{maxHeight:'800px', overflowY:'auto', display:'flex', flexDirection:'column', gap:8}}>
            {newsLoading && <div style={{color:'#666', textAlign:'center', padding:'20px 0'}}>Đang tải...</div>}
            {!newsLoading && newsItems.length === 0 && <div style={{color:'#888'}}>Chưa có tin tức</div>}
            {!newsLoading && newsItems.map(n => (
              <div key={n.id} style={{padding:10, background:'#fbfbff', border:'1px solid #e6e9ef', borderRadius:6}}>
                <div style={{fontWeight:600, fontSize:13, color:'#0b69ff', marginBottom:4}}>{n.title}</div>
                <div style={{fontSize:12, color:'#666', marginBottom:4}}>{n.content}</div>
                <div style={{fontSize:11, color:'#999'}}>{n.date}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="calculator-layout">
        <aside className="calculator-sidebar">
          <InputForm
            loanAmount={loanAmount}
            setLoanAmount={setLoanAmount}
            termYears={termYears}
            setTermYears={setTermYears}
            gracePeriodYears={gracePeriodYears}
            setGracePeriodYears={setGracePeriodYears}
            promotionalRates={promotionalRates}
            setPromotionalRates={setPromotionalRates}
            floatingRate={floatingRate}
            setFloatingRate={setFloatingRate}
            monthlyIncome={monthlyIncome}
            setMonthlyIncome={setMonthlyIncome}
            penaltyRates={penaltyRates}
            setPenaltyRates={setPenaltyRates}
          />
        </aside>

        <main className="calculator-main">
          <SummaryCard
            summary={summary}
            loanAmount={loanAmount}
            monthlyIncome={monthlyIncome}
          />

          <LoanScheduleTable
            schedule={schedule}
            monthlyIncome={monthlyIncome}
            loanInfo={loanInfo}
          />
        </main>
      </div>
    </div>
  );
};

export default LoanCalculator;
