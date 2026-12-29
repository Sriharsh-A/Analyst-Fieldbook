type Lesson = {why:string; prep:string; steps:string[]; hint:string; result:string};
const lesson=(why:string,prep:string,steps:string[],hint:string,result:string):Lesson=>({why,prep,steps,hint,result});
export const guidance:Record<string,Lesson>={
 ex1:lesson("You are the analyst for a retail operations team. Before building any chart, we need to know what the business wants and what the data actually says. Today is about understanding, not fixing.","Excel installed; download the practice CSV. Create a folder called Retail Operations Analysis, with data and deliverables subfolders.",[
 "Save retail-operations.csv inside data. Open Excel, create a blank workbook, choose Data > From Text/CSV, select the file and click Load. If you open the CSV directly, save it as an .xlsx workbook instead.",
 "Save as deliverables/01-data-audit.xlsx. Rename the imported sheet Raw. Do not change Raw; it is your reference. Create a new sheet called Data Dictionary.",
 "Look through the first 10 rows. Write the meaning of one row in your own words. Select the data range on Raw and note how many data rows and fields it contains (exclude the header). Compare order IDs: are they necessarily unique?",
 "In Data Dictionary, make columns Field, Meaning, Example, Data type and Quality concern. Add one row for each field. Start with order_id (text), order_date (date), region (text), then inspect the remaining fields.",
 "Create a sheet called Business Brief. Write three questions: which regions have the most late deliveries, whether late orders are more likely to be returned, and how satisfaction changes by region. For each, note the fields you would need.",
 "Save the workbook. In the evidence box, record the file name, row and column counts you observed, your definition of one row, and your three questions. Do not clean anything yet."
 ],"If a CSV opens in one column, use Data > From Text/CSV and select comma as delimiter. The practice CSV has 10 headers; compare against your own import. A row is an order record, but repeated IDs must be investigated before counting orders.","A saved workbook containing Raw, Data Dictionary and Business Brief. You can explain what an analyst would investigate and why."),
 ex2:lesson("Real datasets are messy. An incorrect count now can make every later chart wrong.","Open 01-data-audit.xlsx; save a copy as 02-cleaned-orders.xlsx.",[
 "Duplicate Raw into a Working sheet. Format the data as a table (Ctrl+T, My table has headers). Leave Raw untouched.",
 "Use COUNTIF on order_id (for example =COUNTIF(A:A,A2)) to flag repeated IDs. Filter values above 1. Compare the full rows before removing confirmed exact duplicates.",
 "Inspect region values using the filter list. Add a helper column with TRIM to remove spaces, then standardize spelling/case. Document each mapping.",
 "Filter blanks in rating and count them. Keep missing ratings blank. Check dates, units, promised_days and actual_days for invalid values; investigate before correcting.",
 "Create a Clean sheet or clean table with one row per validated order. Save a separate cleaned CSV by exporting the clean sheet only. Add a Cleaning Log with original counts, rules and final counts."
 ],"Duplicate IDs are not automatically duplicate transactions. Keep conflicting records for investigation; only remove identical rows or apply a justified rule.","Cleaned workbook, cleaned CSV and audit log with before/after counts."),
 ex3:lesson("Turn raw columns into metrics a manager can act on.","Open the clean table from ex2.",[
 "Add a Late flag column with an IF formula: compare actual_days to promised_days. Return blank if either value is missing.",
 "Add Late days (MAX of zero and actual minus promised) and a Month column from order_date. Test five orders by hand.",
 "Create a Metrics sheet. Count distinct clean orders; count rows with valid dates/durations, late flags and returns. Use COUNTIFS where appropriate.",
 "Divide late orders by eligible orders; divide returned orders by orders with known return status. Format rates as percentages, and calculate average rating excluding blanks.",
 "Write a short definition and denominator beside each metric. Compare totals against Clean."
 ],"For a table formula, type =IF(OR([@actual_days]=\"\",[@promised_days]=\"\"),\"\",IF([@actual_days]>[@promised_days],1,0)). Understand each part before copying.","Metrics sheet and validated calculated columns."),
 ex4:lesson("Find which segments deserve the operations team's attention.","Use the cleaned table with metric columns.",[
 "Select the table and choose Insert > PivotTable > New Worksheet.",
 "Drag Region to Rows and Order ID to Values (Count). Add Late flag to Values; set its summary to Average, knowing 1 means late and blanks are excluded.",
 "Make a second pivot by Category and Channel; use a month field for a monthly view.",
 "Add filters, compare counts and rates, and check that pivot grand totals match the Metrics sheet.",
 "Write two observations including both the rate and the number of orders. Avoid declaring a tiny segment the worst without context."
 ],"If a field says Sum of Order ID instead of Count, use Value Field Settings. An average of a 0/1 flag is a rate.","Two or more reconciled pivot tables and written findings."),
 ex5:lesson("Give a manager a compact view they can use in a meeting.","Use your verified pivots and metrics.",[
 "Create a Dashboard sheet. Put order count, late rate, return rate and average observed rating at the top.",
 "Select the monthly pivot and Insert a line chart. Use a bar chart for region or category comparisons.",
 "Select a pivot and Insert Slicer for Region/Category. Connect compatible pivots via Report Connections.",
 "Change two filters and confirm the KPIs and visuals update consistently; label any KPI that is not filter-linked.",
 "Add two findings grounded in results and one limitation. Save a screenshot and workbook."
 ],"For percentages, use a clearly labeled percent axis. Don't use charts that imply missing ratings are zero.","A usable one-page Excel dashboard and two evidence-based observations."),
 sql1:lesson("SQL is how analysts retrieve and inspect business data without manually scrolling through spreadsheets.","Use the cleaned CSV; set up PostgreSQL with pgAdmin (or SQLite if already installed).",[
 "Create a local database named retail_ops. In pgAdmin, connect to it and open Query Tool.",
 "Create an orders table with columns matching the CSV header exactly. Use text for order_id/region/category/channel/returned, date for order_date, integer for units/days/rating; allow nulls where appropriate. Match the actual CSV header, including helper columns if exported.",
 "Import the cleaned CSV using the table's Import/Export Data dialog; choose CSV, Header, comma delimiter. If using SQLite, use its CSV import feature instead.",
 "Run SELECT * FROM orders LIMIT 10; then SELECT COUNT(*) FROM orders; compare with Excel.",
 "Practice selecting two fields, aliasing a field, ordering by date and limiting rows. Save the five queries in 01-inspect.sql."
 ],"If imports fail, compare the number and order of fields with your table schema. Blank numeric fields should be imported as NULL.","A populated local orders table and a saved first query file."),
 sql2:lesson("Filtering turns a large order table into a specific question.","Open your retail_ops query editor.",[
 "Run SELECT * FROM orders WHERE region = 'North'; inspect the rows.",
 "Write filters for returned orders, one category, a date range, and a list of regions using IN or BETWEEN.",
 "Build a CASE expression that returns 1 for actual_days > promised_days, 0 for on-time, NULL when either is missing.",
 "Test the expression on 10 rows and use WHERE to inspect missing ratings with IS NULL.",
 "Count late orders and compare to Excel. Save queries as 02-filter.sql."
 ],"SQL uses single quotes for text; NULL is not an empty string or zero.","Five filter queries and a verified late flag."),
 sql3:lesson("Use SQL to summarize results at business level.","Have the SQL import and late flag logic ready.",[
 "Start with SELECT region, COUNT(*) FROM orders GROUP BY region;",
 "Use a CASE inside SUM to count late orders, and count only eligible orders in the denominator. Multiply by 1.0 or cast to numeric before dividing.",
 "Repeat for return rate and AVG(rating). Group by category, then by month (PostgreSQL date_trunc or SQLite strftime).",
 "Use HAVING COUNT(*) >= 10 to inspect sufficiently populated segments; keep the full summary too.",
 "Compare the same filters to Excel, investigate differences and save 03-kpis.sql."
 ],"Use NULLIF(denominator,0) so division by zero is handled. AVG ignores NULL.","Regional, category and monthly KPI query pack."),
 sql4:lesson("Analysts join tables to add context. We must preserve the grain of one clean order.","Use the validated orders table.",[
 "Create a region lookup from distinct cleaned regions, with one row per region. Create a similar category lookup.",
 "Check for duplicate lookup keys with GROUP BY key HAVING COUNT(*) > 1.",
 "Use LEFT JOIN from orders to the region lookup on matching region. Check the joined count equals original orders.",
 "Run an INNER JOIN and compare. Test with a small temporary sample containing an unmatched region.",
 "Document which join preserves all orders and save 04-joins.sql."
 ],"If joined counts rise, check both keys for duplicate matches.","Two lookup tables plus verified joins and an explanation of grain."),
 sql5:lesson("Rank operational segments to prioritize investigation, without ignoring sample size.","Use verified aggregated queries.",[
 "Place a regional monthly KPI query in WITH monthly AS (...). Select from the CTE to inspect results.",
 "Add RANK() OVER (PARTITION BY month ORDER BY late_rate DESC) to rank regions within each month.",
 "Compare RANK with ROW_NUMBER when two values tie. Inspect the supporting order counts.",
 "Flag small groups separately rather than treating all rankings as equally reliable.",
 "Save the query and one annotated result table."
 ],"Aggregate first, then rank the grouped rows in an outer SELECT.","A reusable CTE and ranked operational insight table."),
 sql6:lesson("An analyst's output isn't a pile of queries; it is an answer to a business question.","Open your previous SQL files.",[
 "Write one question each for region lateness, category performance, returns, channel mix and missing ratings.",
 "For each question, choose the grain, denominator and grouping before writing the query.",
 "Execute and save the SQL; copy a compact result table into your findings document.",
 "Check totals against earlier metrics and note sample sizes or missing fields.",
 "Write a plain-language conclusion and a recommended investigation for each question."
 ],"A relationship does not prove cause. Explain what the data supports and what it doesn't.","Five reproducible SQL findings with context."),
 bi1:lesson("Power Query makes data cleaning repeatable on refresh.","Install/open Power BI Desktop on Windows; keep the raw CSV handy.",[
 "Choose Home > Get data > Text/CSV, select raw retail-operations.csv, then Transform Data.",
 "Check the header and data types. Set order date to Date, numeric days/units/ratings to Whole Number, text fields to Text.",
 "Trim and normalize region; inspect duplicates, remove confirmed identical rows, and keep missing ratings null.",
 "Rename the query Orders. Inspect Applied Steps and rename meaningful transformations.",
 "Close & Apply, then compare the row count and missing ratings with Excel/SQL."
 ],"If dates are parsed incorrectly, use Change Type > Using Locale and choose the appropriate date format.","A saved .pbix with repeatable transformations and reconciled counts."),
 bi2:lesson("A model helps filters work consistently across charts.","Open your .pbix file from bi1.",[
 "In Power Query, reference Orders to create Region and Category dimensions. Keep just the dimension key, then remove duplicates.",
 "Create a Date table with CALENDAR(MIN(Orders[order_date]), MAX(Orders[order_date])) using Modeling > New table. Add month/year fields and mark it as a date table.",
 "In Model view, connect each dimension key to Orders using one-to-many, single direction toward Orders.",
 "Inspect relationship cardinality and ensure dimension values are unique.",
 "Check an order-count visual with and without a region or month filter; compare with SQL."
 ],"Avoid many-to-many relationships just to silence a modeling error. Fix non-unique dimension keys first.","A star-style model with working filters."),
 bi3:lesson("DAX measures calculate meaningful KPIs in the current filter context.","Use the model from bi2.",[
 "In Report view, choose Modeling > New measure. Create Total Orders = DISTINCTCOUNT(Orders[order_id]).",
 "Create eligible and late-order counts using CALCULATE or FILTER to include valid promised/actual days. Create Late Rate = DIVIDE([Late Orders], [Eligible Orders]).",
 "Create return rate with a known-status denominator; create average observed rating with AVERAGE.",
 "Add a card for each measure and format rates as percentages.",
 "Select a region filter and compare with Excel/SQL for the same records; test an empty selection."
 ],"DIVIDE handles a zero denominator; a calculated column is not the same as a measure that responds to filters.","Verified DAX measures and a KPI validation table."),
 bi4:lesson("Make a dashboard that answers the manager's main questions at a glance.","Have the validated model and measures.",[
 "Rename the first report page Operations Overview. Add four KPI Card visuals across the top.",
 "Add a line chart of monthly late rate; use the date table month sorted chronologically.",
 "Add horizontal bars for region and category performance, showing order counts in tooltips.",
 "Add region/category/date slicers. Test cross-filter behavior and use Edit interactions if needed.",
 "Add a short findings text box; use clear labels and units. Save the .pbix and a screenshot."
 ],"Use the same measure in every visual. Don't use Sum of Late Rate when you have a proper measure.","An interactive Power BI overview page."),
 bi5:lesson("Help the manager move from overview to specific action.","Use your overview page.",[
 "Create a second report page with order_id, date, region, actual/promised days, returned and rating in a table.",
 "Add region as a drill-through field if appropriate, then test from an overview visual; otherwise add synced slicers.",
 "Compare three filter combinations against SQL totals.",
 "Write three recommendations, each with an observed result, relevant count, limitation and proposed action.",
 "Save dashboard screenshots and a short explanation of the decision each page supports."
 ],"Investigate the worst segments with enough data, rather than assuming high rates prove operational failure.","Detail page and a stakeholder-ready insight narrative."),
 py1:lesson("Python lets you reproduce the logic you already understand in Excel.","Open VS Code with Python installed; create analysis.py.",[
 "Create five dictionaries representing orders, using real field names and manually typed sample values.",
 "Place them in a list. Print the order IDs with a for loop.",
 "Write a function that returns None for missing promised/actual days, otherwise returns 1 if actual exceeds promised and 0 if not.",
 "Call the function for each sample order; compare results to your own manual calculation.",
 "Add example tests for on-time, late and missing data. Save the script."
 ],"Start with a tiny sample. Use def late_flag(promised, actual): and explicit None checks.","A small working Python function you can explain."),
 py2:lesson("Read a real CSV safely rather than relying on hard-coded examples.","Place the cleaned CSV beside your script.",[
 "Use import csv and open the file with newline='' and encoding='utf-8-sig'. Loop through csv.DictReader.",
 "Print the first five rows and their field names.",
 "Convert text days/units to integers, parse dates and turn blank rating into None. Record invalid fields instead of silently discarding records.",
 "Calculate late counts and eligible counts; compare rates with SQL.",
 "Export a small summary CSV and rerun from the project folder."
 ],"CSV fields arrive as strings. Check blanks before calling int().","A repeatable CSV analysis script with error reporting."),
 py3:lesson("A reusable analysis is easier to trust, maintain and share.","Use your previous script.",[
 "Split it into load_orders, validate_orders, calculate_metrics and export_summary functions.",
 "Return structured results rather than printing everything inside each function.",
 "Write assertions for on-time, late, missing and zero denominator conditions.",
 "Run the script from a clean project folder and compare output to your workbook.",
 "Add a README explaining what command to run and where output is saved."
 ],"Use a small known test dataset to verify logic independently of the large CSV.","Script with functions, tests and run instructions."),
 pd1:lesson("Pandas is a convenient tool for exploring tabular data in Python.","Create a Python environment, install pandas, and open a notebook or script.",[
 "Import pandas as pd and load the raw CSV with pd.read_csv.",
 "Inspect df.head(), df.shape, df.info() and df.describe().",
 "Use df.isna().sum() for missingness and df.duplicated().sum() for identical rows.",
 "Inspect repeated order IDs with duplicated(subset=['order_id'], keep=False); compare category/region values with value_counts().",
 "Save a profiling summary and compare it to your original Excel data audit."
 ],"df.shape gives (rows, columns). An order ID duplicate and identical full-row duplicate are different checks.","A profiling notebook with a data-quality summary."),
 pd2:lesson("Make the same cleaning decisions reproducibly in code.","Start from your raw DataFrame.",[
 "Copy the raw DataFrame and standardize text fields with .str.strip() plus your documented region mapping.",
 "Parse order_date with pd.to_datetime; convert numeric fields with pd.to_numeric. Investigate conversion failures.",
 "Inspect duplicated IDs before dropping confirmed identical rows.",
 "Keep missing ratings as missing; check units and delivery-day ranges.",
 "Export clean_orders.csv with index=False and reconcile rows and counts with Excel."
 ],"Do not automatically use fillna(0). Missing ratings are unknown, not zero.","A cleaned DataFrame and matching CSV."),
 pd3:lesson("Pandas can reproduce the same grouped analysis you wrote in SQL.","Load the cleaned DataFrame.",[
 "Create a late flag, retaining missing inputs as missing. Create a month column.",
 "Group by region with groupby, aggregate counts and late rate using agg.",
 "Create a unique region dimension and merge using validate='many_to_one'; verify row counts.",
 "Create a monthly/category pivot_table and compare three outputs to the SQL results.",
 "Save segment summary CSVs and explain each denominator."
 ],"Aggregation must use eligible records for rates; confirm that missing late flags aren't counted as on-time.","Grouped summary tables with SQL reconciliation."),
 pd4:lesson("Turn a notebook into a readable analytical story.","Use your cleaned data and grouped summaries.",[
 "Start the notebook with objective and dataset limitations.",
 "Plot monthly order counts as a line chart and region late rates as sorted bars.",
 "Plot a rating distribution for observed ratings only and report the missing count separately.",
 "Label axes and units; write a short interpretation below every chart.",
 "Restart the notebook kernel and run all cells in order. Save the notebook and figures."
 ],"Use matplotlib or pandas plotting; include denominators beside rates.","A reproducible visual analysis notebook."),
 st1:lesson("Statistics helps explain variation hidden behind the average.","Use cleaned actual_days values in Excel or Pandas.",[
 "Compute mean, median, quartiles and standard deviation for actual delivery days.",
 "Plot a histogram or box plot; look for skew, outliers and gaps.",
 "Compare two regions using the same summaries, with sample counts.",
 "Inspect unusual values in the source and explain whether they're plausible.",
 "Write a paragraph describing typical delivery time and variability."
 ],"Extreme values can pull the mean; compare the median before describing a typical delivery.","A distribution summary with an interpretation."),
 st2:lesson("A high percentage from a tiny group can be deceptive.","Use the region and monthly summary tables.",[
 "Select several regions and record late orders, eligible orders and rate.",
 "Compare a small group and a larger group. Calculate how the rates change if one extra order is late.",
 "Plot rates with the number of eligible orders beside each point or bar.",
 "Flag groups with low counts and avoid overstating differences.",
 "Write a memo explaining what additional data would improve the comparison."
 ],"A rate of 1/2 is far less stable than 100/200, even though both equal 50%.","A comparison memo with denominators and limitations."),
 st3:lesson("Explore whether late deliveries and returns move together, without assuming causation.","Use the cleaned dataset and known return statuses.",[
 "Create late/on-time groups and count returned and eligible orders in each.",
 "Calculate group return rates and their difference in percentage points.",
 "Break the comparison down by category or channel. Note whether the pattern changes.",
 "Check sample sizes and missing data; identify plausible confounders.",
 "Write what you found, what cannot be concluded and what further data would help."
 ],"Say 'associated with', not 'caused by', unless the study design supports causation.","A comparison with measured rates, subgroup checks and caveats."),
 st4:lesson("Your final task is to communicate findings someone can act on.","Gather your Excel, SQL, Power BI and notebook deliverables.",[
 "Write a one-page case study with business objective, dataset and methods.",
 "Choose three verified findings; cite the metric, relevant segment and sample size.",
 "For each, name a practical recommended action or further investigation.",
 "Include data quality, synthetic data and causality limitations.",
 "Organize files into a portfolio repo with a clear README, screenshots and reproducible steps. Practice a two-minute explanation of your work."
 ],"Do not invent business impact. Distinguish observed findings from proposed improvements.","A complete, honest portfolio case study ready to explain in an interview.")
};
