#include <bits/stdc++.h>
using namespace std;

bool compareFirst(const pair<long long, long long> &a, const pair<long long, long long> &b) {
    return a.first < b.first;
}

void solve(){
    long long n,p ;
    cin>>n>>p;

    vector<pair<long long ,long long>> arr(n);
    for(int i=0 ; i< n ;i++){
        cin >> arr[i].second; 
    }
    for(int i=0 ; i< n ;i++){
        cin>> arr[i].first;  //Cost
    }

    sort(arr.begin() , arr.end() , compareFirst);
    
    if(arr[0].first > p){
        cout<< (p*n) << endl;
        return;
    }
    if(n==0){
        cout << 0<<endl;
        return;
    }

    long long  ptr= 0, know= 1 , sum =p;
    while(know < n && ptr < n && arr[ptr].first < p){
        long long to_add = min(n - know, arr[ptr].second);
        
        sum += (to_add * arr[ptr].first);
        know += to_add;
        ptr++;
    }
    if(know < n){
        sum += (n - know) * p;
    }
    cout << sum << endl;
    return;
    
}







int main(){
    ios::sync_with_stdio(0);
    cin.tie(0);
    int t;
    cin>>t;
    while(t-->0){
       solve();
    }
    return 0;
}

